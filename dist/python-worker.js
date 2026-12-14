import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.mjs";

const ready = loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/" });
const driver = String.raw`
import ast
import contextlib
import inspect
import io
import json
import os
import random
import sys
import tempfile
import traceback

class NeedInput(BaseException):
    pass

class TerminalInput(io.TextIOBase):
    def __init__(self, lines, echo):
        self.lines = iter(lines)
        self.echo = echo
        self.index = 0

    def readline(self, size=-1):
        try:
            line = next(self.lines)
        except StopIteration:
            raise NeedInput() from None
        self.index += 1
        if self.echo:
            print(line)
        return line + "\n"

class BoundedOutput(io.StringIO):
    def write(self, text):
        remaining = 24000 - self.tell()
        if remaining > 0:
            super().write(text[:remaining])
        return len(text)

async def run_lesson(source, responses, echo, want_trace, assertion_code):
    terminal = TerminalInput(responses, echo)
    output = BoundedOutput()
    frames = []
    outcome = {"type": "result", "ok": True}
    old_stdin, old_trace, old_cwd = sys.stdin, sys.gettrace(), os.getcwd()
    seed_state = random.getstate()
    random.seed(0)

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "practice.py":
            return None
        if event == "line" and len(frames) < 160:
            local_values = {}
            for name, value in frame.f_locals.items():
                if name.startswith("__") or len(local_values) >= 10:
                    continue
                if type(value) is str:
                    local_values[name] = repr(value[:80])
                elif type(value) in (int, float, bool, type(None)):
                    local_values[name] = repr(value)
                elif type(value) in (list, dict, tuple, set):
                    local_values[name] = type(value).__name__ + "(" + str(len(value)) + " items)"
            frames.append({"line": frame.f_lineno, "scope": frame.f_code.co_name, "values": local_values})
        return tracer

    with tempfile.TemporaryDirectory() as directory:
        try:
            os.chdir(directory)
            sys.stdin = terminal
            scope = {"__name__": "__main__", "__file__": os.path.join(directory, "practice.py")}
            with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
                if want_trace:
                    sys.settrace(tracer)
                compiled = compile(source, "practice.py", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
                value = eval(compiled, scope)
                if inspect.isawaitable(value):
                    await value
                if assertion_code:
                    exec(compile(assertion_code, "challenge.py", "exec"), scope)
        except NeedInput:
            outcome = {"type": "input", "ok": False, "number": terminal.index + 1}
        except BaseException as error:
            outcome = {"type": "result", "ok": False}
            visible = [f for f in traceback.extract_tb(error.__traceback__) if f.filename in ("practice.py", "challenge.py")]
            detail = "".join(traceback.format_list(visible) + traceback.format_exception_only(type(error), error))
            output.write(("\n" if output.tell() else "") + detail)
        finally:
            sys.settrace(old_trace)
            sys.stdin = old_stdin
            random.setstate(seed_state)
            os.chdir(old_cwd)

    outcome["text"] = output.getvalue()
    if len(outcome["text"]) >= 24000:
        outcome["text"] += "\n[Output truncated]"
    outcome["trace"] = frames
    return outcome
`;

let scope;
self.onmessage = async ({ data }) => {
  try {
    const python = await ready;
    if (!scope) {
      scope = python.runPython("dict(__name__='orcky_runner')");
      python.runPython(driver, { globals: scope });
    }
    const imports = data.code + "\n" + (data.assertions ?? "");
    const optional = [["sqlite3", /\bsqlite3\b/], ["_pydecimal", /\bdecimal\b/]];
    for (const [name, pattern] of optional) {
      if (pattern.test(imports) && !python.loadedPackages[name]) await python.loadPackage(name);
    }
    self.postMessage({ type: "running" });
    scope.set("source", data.code);
    scope.set("responses_json", JSON.stringify(data.responses));
    scope.set("echo", data.echo);
    scope.set("want_trace", data.trace);
    scope.set("assertion_code", data.assertions ?? "");
    const result = await python.runPythonAsync(
      "json.dumps(await run_lesson(source, json.loads(responses_json), echo, want_trace, assertion_code))",
      { globals: scope }
    );
    self.postMessage(JSON.parse(result));
  } catch (error) {
    self.postMessage({ type: "result", ok: false, text: String(error).slice(-4000), trace: [] });
  }
};
