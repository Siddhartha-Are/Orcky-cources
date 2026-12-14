const courses = {
  "python": {
    "title": "Python Course",
    "label": "Python 3",
    "icon": "Py",
    "description": "Follow a self-paced path from your first Python script to testable command-line apps, data processing, databases, and advanced language features.",
    "lessons": [
      {
        "title": "Running Python, variables, and arithmetic",
        "summary": "First scripts and arithmetic",
        "group": "Getting started",
        "body": [
          "A script is a text file whose name ends in .py. Save the file in your editor, then run python3 followed by the file path in the terminal. Python runs top-level statements from top to bottom. The terminal prompt belongs to the shell. A >>> prompt belongs to the Python interpreter. Type exit() if you need to leave the interpreter and return to the shell.",
          "Use quotes for text and leave numbers unquoted when you want arithmetic. A variable gives a value a name. Use lowercase names with underscores, such as unit_price. Assignment with = updates the value associated with the name. A comment starts with # and runs to the end of the line.",
          "Python evaluates multiplication before addition. Parentheses make the intended grouping explicit. print() can display several values separated by commas. If Python reports a NameError, match the variable's spelling and capitalization with its assignment. If it reports a SyntaxError, check the indicated line and the line above for unclosed quotes or parentheses."
        ],
        "practice": [
          "intro.py — Store a name, role, and learning goal as three variables. Display them on separate labeled lines. Change only the variables and run again.",
          "bill_total.py — Multiply 120 by 3, then add delivery of 25. Print subtotal and total. Expect 360 and 385. When quantity is 0, expect 0 and 25.",
          "rectangle.py — For length 8 and width 5, print area and perimeter. Expect 40 and 26.",
          "time_total.py — Convert 2 hours and 35 minutes to minutes. Expect 155. Change the hours to 0 and expect 35.",
          "score_update.py — Start at 10, add 5, then subtract 3, reassigning after each step. Print 10, 15, and 12 in that order.",
          "order_math.py — Predict and then print 2 + 3 * 4 and (2 + 3) * 4. Explain the difference in one comment. Expect 14 and 20.",
          "debug_variables.py — Put print(total) before total = 7 in a scratch file. Read the error and save a corrected version that prints 7. Add a comment explaining your fix."
        ],
        "code": "name = \"Asha\"\nprint(\"Hello,\", name)\nprint(3 * 4)",
        "input": "",
        "expected": "Hello, Asha\n12",
        "quiz": [
          "What does print(2 + 3 * 4) display?",
          [
            "20",
            "14",
            "24"
          ],
          1,
          "Multiplication happens before addition. Parentheses can change the order."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Calculate a bill",
          "prompt": "Print the total for three items priced at 120 each and a delivery charge of 25. Print only the total.",
          "starter": "unit_price = 120\nquantity = 3\ndelivery = 25\n# Calculate and print the total.",
          "hint": "Multiply the unit price by the quantity before adding delivery.",
          "cases": [
            {
              "label": "Three items plus delivery",
              "responses": [],
              "expected": "385",
              "assertions": ""
            }
          ],
          "solution": "unit_price = 120\nquantity = 3\ndelivery = 25\nprint(unit_price * quantity + delivery)"
        }
      },
      {
        "title": "Input, text, and numeric conversions",
        "summary": "Converters and text processing",
        "group": "Getting started",
        "body": [
          "input() pauses and returns what you type as a string. Convert text with int() when it must represent a whole number or float() when decimal values are allowed. Try typing 3.5 into int() in a scratch file and read the ValueError. You will learn to recover from invalid input in the exceptions lesson.",
          "Use an f-string such as f\"Total: {total:.2f}\" to display a computed value with two decimal places. Display formatting changes the text you print and leaves the original number available for later calculations. Use .strip() to trim surrounding whitespace, .lower() or .upper() to change case, and len() to count characters.",
          "The / operator divides. For nonnegative integers, // gives the whole-number quotient and % gives the remainder. Work out the expected result on paper before writing the code. For these numeric exercises, use valid inputs and assume any divisor is positive."
        ],
        "practice": [
          "temperature.py — Read Celsius and print Fahrenheit using Celsius × 9 ÷ 5 + 32. Check 0 gives 32.00, 100 gives 212.00, and −40 gives −40.00.",
          "bill_splitter.py — Read bill, tip percentage, and group size. Print tip, final bill, and cost per person. For 1000, 10, and 4, expect 100.00, 1100.00, and 275.00.",
          "name_badge.py — Strip the entered name, print it in uppercase, and print its length. For “  Asha  ” expect ASHA and 4.",
          "minutes.py — Convert total minutes into hours and remaining minutes using // and %. Check 155 gives 2 hours 35 minutes and 59 gives 0 hours 59 minutes.",
          "average.py — Read three decimal scores and show their average to two places. Check 10.5, 12.5, 13 gives 12.00.",
          "distance.py — Read kilometres and convert to metres. Check 2.75 gives 2750.00 metres.",
          "coins.py — Read a whole amount and show how many 10-unit coins fit and the remainder. Check 47 gives 4 and 7, and 0 gives 0 and 0."
        ],
        "code": "distance = float(input(\"Distance in kilometres: \"))\nhours = float(input(\"Elapsed hours: \"))\nprint(f\"Average speed: {distance / hours:.2f} km/h\")",
        "input": "",
        "expected": "Distance in kilometres: 7\nElapsed hours: 2\nAverage speed: 3.50 km/h",
        "quiz": [
          "What type does input() return?",
          [
            "int",
            "float",
            "str"
          ],
          2,
          "input() returns text. Convert it explicitly for arithmetic."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Read two amounts",
          "prompt": "Read two whole numbers with input() and print their sum. For the output checks, pass no text to input().",
          "starter": "first = int(input())\n# Read the second value, then print the sum.",
          "hint": "Use a second int(input()) call. input returns text, so convert both values.",
          "cases": [
            {
              "label": "Two positive numbers",
              "responses": [
                "12",
                "8"
              ],
              "expected": "20",
              "assertions": ""
            },
            {
              "label": "Zero and a negative number",
              "responses": [
                "0",
                "-4"
              ],
              "expected": "-4",
              "assertions": ""
            },
            {
              "label": "Repeat the same value",
              "responses": [
                "7",
                "7"
              ],
              "expected": "14",
              "assertions": ""
            }
          ],
          "solution": "first = int(input())\nsecond = int(input())\nprint(first + second)"
        },
        "sampleInput": [
          "7",
          "2"
        ],
        "setup": "Run the example and reply with 7 for distance, then 2 for hours."
      },
      {
        "title": "Comparisons, conditions, and Boolean logic",
        "summary": "Decision programs",
        "group": "Getting started",
        "body": [
          "A comparison such as score >= 60 evaluates to True or False. Use == to test equality. The if block runs when its condition is true. Use elif for another condition and else for the remaining case. In a chain, Python runs the first matching block.",
          "Use four spaces to indent statements within a block. A line ending in a colon introduces that block. Use and when both conditions must hold, or when at least one can hold, and not when you need to reverse a Boolean result.",
          "Write down thresholds and test the value below, at, and above each boundary. For this lesson assume valid integer input. Reject inputs outside the business rule before applying the normal conditions."
        ],
        "practice": [
          "grades.py — Given an integer score, return A for 90–100, B for 75–89, C for 60–74, D for 0–59, and Invalid otherwise. Test 59, 60, 74, 75, 89, 90, 100, and 101.",
          "shipping.py — Reject negative order totals. Charge 80 below 500, 40 from 500 through 999, and 0 from 1000 upward. Print shipping and final total. Check −1, 499, 500, 999, and 1000.",
          "parity.py — Use the remainder to label an integer even or odd. Check 0 and −4 are even and −3 is odd.",
          "largest.py — Read three integers and print the largest using comparisons. Check 4, 9, 2 gives 9 and 7, 7, 3 gives 7.",
          "leap_year.py — Given a positive year, print whether it is leap. A year divisible by 400 is leap. Otherwise it is leap when divisible by 4 and indivisible by 100. Check 1900, 2000, 2024, and 2025.",
          "entry.py — Admit a visitor only if they are at least 18 and an ID answer equals yes after stripping and lowercasing. Test age 17 with yes, age 18 with “ YES ”, and age 18 with no.",
          "calculator.py — Read two integers and an operator from +, −, *, /. Use '-' for subtraction in the prompt. Handle division by zero and unsupported operators with messages. Check 8 / 2 and 8 / 0."
        ],
        "code": "age = 17\nif age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Under 18\")",
        "input": "",
        "expected": "Under 18",
        "quiz": [
          "Which expression compares two values?",
          [
            "score = 60",
            "score == 60",
            "score: 60"
          ],
          1,
          "== compares values. A single = assigns a value."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Check a shipping threshold",
          "prompt": "Read an order total as a whole number. Print Invalid for a negative total, 80 below 500, 40 from 500 to 999, and 0 from 1000. Read input without a prompt.",
          "starter": "total = int(input())\n# Add an if / elif / else chain.",
          "hint": "Reject negative values first. Check the remaining thresholds from low to high.",
          "cases": [
            {
              "label": "Negative",
              "responses": [
                "-1"
              ],
              "expected": "Invalid",
              "assertions": ""
            },
            {
              "label": "Below 500",
              "responses": [
                "499"
              ],
              "expected": "80",
              "assertions": ""
            },
            {
              "label": "At 500",
              "responses": [
                "500"
              ],
              "expected": "40",
              "assertions": ""
            },
            {
              "label": "At 1000",
              "responses": [
                "1000"
              ],
              "expected": "0",
              "assertions": ""
            }
          ],
          "solution": "total = int(input())\nif total < 0:\n    print(\"Invalid\")\nelif total < 500:\n    print(80)\nelif total < 1000:\n    print(40)\nelse:\n    print(0)"
        }
      },
      {
        "title": "Loops, counters, and accumulators",
        "summary": "Repetition and menu logic",
        "group": "Getting started",
        "body": [
          "Use for when you can iterate over a known sequence. range(start, stop) starts at start and ends before stop. range(1, 6) yields 1 through 5. A loop can update an accumulator, such as total = total + number, or count matching values with a counter.",
          "Use while when the stopping point depends on input or a condition. Ensure something inside the loop can change that condition. break exits the current loop early. Follow the variables by hand for the first three iterations before running the script.",
          "A sentinel is a special value that ends input. Check the sentinel before adding the value to a total. If a practice loop keeps printing forever, stop it with Ctrl+C in the terminal and review its condition."
        ],
        "practice": [
          "multiplication.py — Read an integer and print its table from 1 to 10. For 3, check the first equation is 3 × 1 = 3 and the last is 3 × 10 = 30.",
          "sum_to_n.py — Sum 1 through a nonnegative n using a loop. Check 5 gives 15 and 0 gives 0.",
          "even_count.py — Count even numbers from 1 through n inclusive. Check 10 gives 5 and 1 gives 0.",
          "factorial.py — Multiply the integers from 1 through n for n ≥ 0. Initialise the product to 1. Check 5 gives 120 and 0 gives 1.",
          "running_total.py — Read integers until the user enters 0. Display the count of nonzero entries and their sum. Check 4, −1, 3, 0 gives count 3 and sum 6.",
          "guess.py — Give five attempts to guess 7. For wrong guesses say too high or too low. Stop immediately on success. Check first-attempt success, fifth-attempt success, and five failures.",
          "pattern.py — For n = 4, print four lines containing one, two, three, and four stars. Use a loop and string repetition. For n = 0, print no lines."
        ],
        "code": "for number in range(1, 4):\n    print(number)",
        "input": "",
        "expected": "1\n2\n3",
        "quiz": [
          "Which numbers does range(1, 4) yield?",
          [
            "1, 2, 3",
            "1, 2, 3, 4",
            "0, 1, 2, 3"
          ],
          0,
          "The stop value is excluded."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Sum to n",
          "prompt": "Read a nonnegative integer with no prompt. Use a loop to print the sum from 1 through n.",
          "starter": "n = int(input())\ntotal = 0\n# Loop through the requested numbers.",
          "hint": "Use range(1, n + 1) to include n.",
          "cases": [
            {
              "label": "Five",
              "responses": [
                "5"
              ],
              "expected": "15",
              "assertions": ""
            },
            {
              "label": "Zero",
              "responses": [
                "0"
              ],
              "expected": "0",
              "assertions": ""
            },
            {
              "label": "Ten",
              "responses": [
                "10"
              ],
              "expected": "55",
              "assertions": ""
            }
          ],
          "solution": "n = int(input())\ntotal = 0\nfor value in range(1, n + 1):\n    total += value\nprint(total)"
        }
      },
      {
        "title": "Lists, indexing, and slices",
        "summary": "Ordered collections",
        "group": "Working with data",
        "body": [
          "A list holds values in order. Indexing starts at 0 and a negative index counts from the end. A slice such as values[1:3] takes positions 1 and 2. Trying values[0] on an empty list raises IndexError. Check whether the list has items first.",
          "append() adds an item, remove() removes the first matching item, and in tests membership. Calling remove() on a missing value raises ValueError, so check membership first. A list can contain duplicates. Use len() to count entries, and sum(), min(), and max() for suitable numeric lists.",
          "Use sorted(values) for a new sorted list. Assigning another variable to the same list shares the underlying list, so use values.copy() if you need a separate shallow copy. Avoid removing items from a list as you loop over it. Build a new list of the values you want to keep."
        ],
        "practice": [
          "list_summary.py — For [17, 5, 23, 8, 11], print first, last, first three items, length, minimum, and maximum. Expect 17, 11, [17, 5, 23], 5, 5, 23.",
          "odd_values.py — Use a loop to build a list of odd values from [2, 7, 4, 7, 9]. Expect [7, 7, 9]. Confirm the original is unchanged.",
          "unique_items.py — Remove duplicates while keeping first-seen order. For [\"tea\", \"milk\", \"tea\", \"rice\"] expect [\"tea\", \"milk\", \"rice\"].",
          "second_largest.py — Find the second-largest distinct number. Check [8, 3, 8, 5] returns 5. For [8, 8] display a message that two distinct values are needed.",
          "shopping_list.py — Build a menu to add, remove, list, and quit. Handle empty lists and missing items. Add milk twice and remove it once to confirm one entry remains.",
          "list_copy.py — Copy [4, 2, 9], append 1 to the copy, and print both. Also print a sorted version of the copy. Expect the original [4, 2, 9] to stay intact.",
          "above_average.py — Find values strictly above the average. Check [60, 80, 100] gives [100]. For an empty list, display a message without dividing."
        ],
        "code": "fruit = [\"apple\", \"pear\"]\nfruit.append(\"mango\")\nprint(fruit[-1], fruit[:2])",
        "input": "",
        "expected": "mango ['apple', 'pear']",
        "quiz": [
          "What does items[-1] access in a nonempty list?",
          [
            "The first item",
            "The last item",
            "The item before the last"
          ],
          1,
          "Negative indices count from the end."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Keep first occurrences",
          "prompt": "Define unique_items(items) to return a list with duplicates removed and the first-seen order preserved.",
          "starter": "def unique_items(items):\n    pass",
          "hint": "Build an output list and append an item only when it is absent.",
          "cases": [
            {
              "label": "Repeated items",
              "responses": [],
              "expected": null,
              "assertions": "assert unique_items([\"tea\", \"milk\", \"tea\", \"rice\"]) == [\"tea\", \"milk\", \"rice\"]"
            },
            {
              "label": "Empty list",
              "responses": [],
              "expected": null,
              "assertions": "assert unique_items([]) == []"
            },
            {
              "label": "Noncontiguous duplicates",
              "responses": [],
              "expected": null,
              "assertions": "assert unique_items([2, 1, 2, 3, 1]) == [2, 1, 3]"
            }
          ],
          "solution": "def unique_items(items):\n    result = []\n    for item in items:\n        if item not in result:\n            result.append(item)\n    return result"
        }
      },
      {
        "title": "Tuples, sets, and unpacking",
        "summary": "Choose the collection that fits the problem.",
        "group": "Working with data",
        "body": [
          "A tuple stores an ordered collection whose positions cannot be reassigned. Use it for a small group of values that belong together, such as a coordinate. A one-item tuple requires a trailing comma, as in (7,). Unpacking binds each item to a name. The number of names must match the number of items unless you use a starred target.",
          "A set contains distinct hashable items. Create an empty set with set(). Curly braces with no items create an empty dictionary. Membership tests with in are useful for keeping track of values you have seen. Sets have no positional indexing, so sort a set when its printed order matters.",
          "Use a | b for the union of two sets, a & b for what both contain, and a - b for items unique to a. If order and duplicates are both meaningful, keep a list. If each item needs an associated value, use a dictionary."
        ],
        "code": "point = (4, 7)\nx, y = point\nprint(x + y)\n\npython = {\"Asha\", \"Mira\"}\ngit = {\"Mira\", \"Dev\"}\nprint(sorted(python & git))",
        "input": "",
        "expected": "11\n['Mira']",
        "practice": [
          "coordinates.py — Unpack (3, 4) and calculate x * x + y * y. Expect 25.",
          "unique_tags.py — Deduplicate [\"git\", \"python\", \"git\"]. Return a sorted list and expect [\"git\", \"python\"].",
          "shared_skills.py — For {\"python\", \"git\"} and {\"git\", \"sql\"}, show the skills in both and those in the first set only.",
          "seen_words.py — Walk through a list of words. Use a set to detect repeats and a list to preserve first-seen order.",
          "student_rows.py — Unpack each (name, score) pair in [(\"Asha\", 80), (\"Dev\", 70)]. Print the two names with their scores."
        ],
        "quiz": [
          "How do you create an empty set?",
          [
            "{}",
            "set()",
            "()"
          ],
          1,
          "set() creates an empty set. {} creates an empty dictionary."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Find shared tags",
          "prompt": "Write shared_tags(first, second) to return a sorted list of distinct tags found in both inputs.",
          "starter": "def shared_tags(first, second):\n    pass",
          "hint": "Convert inputs to sets, intersect them with &, then sort the intersection.",
          "cases": [
            {
              "label": "Shared tags",
              "responses": [],
              "expected": null,
              "assertions": "assert shared_tags([\"git\", \"python\", \"git\"], [\"git\", \"sql\"]) == [\"git\"]"
            },
            {
              "label": "More than one match",
              "responses": [],
              "expected": null,
              "assertions": "assert shared_tags([\"c\", \"a\", \"b\"], [\"b\", \"a\"]) == [\"a\", \"b\"]"
            },
            {
              "label": "No overlap",
              "responses": [],
              "expected": null,
              "assertions": "assert shared_tags([\"git\"], []) == []"
            }
          ],
          "solution": "def shared_tags(first, second):\n    return sorted(set(first) & set(second))"
        }
      },
      {
        "title": "Comprehensions, sorting, and iteration",
        "summary": "Transform and filter collections with readable expressions.",
        "group": "Working with data",
        "body": [
          "A list comprehension builds a list from an iterable. Start with a normal loop and append, then recognise its compact form: [expression for item in source if condition]. The filter decides which items get through. The expression produces one new value per item that passes.",
          "enumerate(items, start=1) yields a number and value together. zip(names, scores) pairs elements in order and stops at the shortest input by default. Check lengths before pairing if dropping a value would be a bug.",
          "sorted(values) returns a new list. list.sort() changes the list in place and returns None. Use key to choose what to compare. For example, key=str.lower sorts text without making case the primary distinction. Prefer a simple loop when a comprehension needs multiple decisions or intermediate names."
        ],
        "code": "names = [\"Mira\", \"asha\", \"Dev\"]\nordered = sorted(names, key=str.lower)\nfor number, name in enumerate(ordered, start=1):\n    print(number, name)\n\nsquares = [n * n for n in range(1, 6) if n % 2 == 0]\nprint(squares)",
        "input": "",
        "expected": "1 asha\n2 Dev\n3 Mira\n[4, 16]",
        "practice": [
          "clean_names.py — Strip each name and drop blank strings from [\" Asha \", \"\", \"Dev\"]. Expect [\"Asha\", \"Dev\"].",
          "squares.py — Build squares of odd numbers from 1 to 7 twice, first with a loop and then with a comprehension. Expect [1, 9, 25, 49].",
          "leaderboard.py — Sort score tuples by their second item with a named key function and reverse=True. Test a tie.",
          "labels.py — Print a numbered list starting at 1 using enumerate. Test with three items and with an empty list.",
          "match_records.py — Validate matching lengths for a list of names and a list of scores, then combine them with zip."
        ],
        "quiz": [
          "What does sorted(values) return?",
          [
            "A new sorted list",
            "Nothing",
            "The original list after modifying it"
          ],
          0,
          "sorted returns a new list. list.sort changes the original list in place."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Clean a list of names",
          "prompt": "Write clean_names(names) to strip each name and omit names that become empty.",
          "starter": "def clean_names(names):\n    pass",
          "hint": "Use a list comprehension with an if clause, or write a loop first.",
          "cases": [
            {
              "label": "Leading and trailing spaces",
              "responses": [],
              "expected": null,
              "assertions": "assert clean_names([\" Asha \", \"\", \"  \", \"Dev\"]) == [\"Asha\", \"Dev\"]"
            },
            {
              "label": "Empty input",
              "responses": [],
              "expected": null,
              "assertions": "assert clean_names([]) == []"
            }
          ],
          "solution": "def clean_names(names):\n    return [name.strip() for name in names if name.strip()]"
        }
      },
      {
        "title": "Dictionaries and counting",
        "summary": "Lookups, frequency counts, and records",
        "group": "Working with data",
        "body": [
          "A dictionary maps a unique key to a value. Use stock[\"pens\"] when you know the key exists or stock.get(\"pens\", 0) when 0 is a meaningful default. Assigning to a new key adds it. Assigning to an existing key updates its value.",
          "Use .items() to loop over keys and values together. Use in to check keys. To count occurrences, look up the current count with a default of zero, add one, and store it back under the same key.",
          "A list of dictionaries works well for records with the same fields. For example, each purchase can have a category and an amount. Start with two simple records and print one field from each before writing a summary."
        ],
        "practice": [
          "phone_book.py — Store three fictional names and numbers. Ask for a name and print the number or “Name unavailable”. Test a known and unknown name.",
          "inventory.py — Begin with pens: 5 and books: 2, then add 3 pens and 4 pencils. Expect pens: 8, books: 2, pencils: 4.",
          "letter_count.py — Lowercase text and count each non-space character using a dictionary. Check “Tea eat” gives t: 2, e: 2, a: 2.",
          "word_count.py — Lowercase and split a sentence on whitespace. Ignore punctuation handling in this lesson. Check “Tea tea milk” produces tea: 2 and milk: 1.",
          "student_marks.py — For Asha 80, Dev 70, and Mira 90, display each score, average 80, and the top student. Change Dev to 90 and print both top names. Handle an empty dictionary.",
          "category_totals.py — Use records for Food 120, Travel 30, and Food 20. Accumulate by category. Expect Food 140 and Travel 30.",
          "reverse_lookup.py — Given a dictionary of students and cities, ask for a city and print all matching names. Check a city with two matches and a city with none."
        ],
        "code": "stock = {\"pens\": 5}\nstock[\"pens\"] += 2\nfor item, count in stock.items():\n    print(item, count)",
        "input": "",
        "expected": "pens 7",
        "quiz": [
          "If pens is missing, what is stock.get('pens', 0)?",
          [
            "0",
            "None",
            "KeyError"
          ],
          0,
          "The second argument supplies the default when a key is absent."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Count words",
          "prompt": "Define word_counts(text) to lowercase and count whitespace-separated words in a dictionary.",
          "starter": "def word_counts(text):\n    counts = {}\n    # Count each word.\n    return counts",
          "hint": "Use counts.get(word, 0) to find the value before increasing it.",
          "cases": [
            {
              "label": "Case and repetition",
              "responses": [],
              "expected": null,
              "assertions": "assert word_counts(\"Tea tea milk\") == {\"tea\": 2, \"milk\": 1}"
            },
            {
              "label": "Empty",
              "responses": [],
              "expected": null,
              "assertions": "assert word_counts(\"\") == {}"
            }
          ],
          "solution": "def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts"
        }
      },
      {
        "title": "Functions, arguments, and return values",
        "summary": "Reusable functions and simple checks",
        "group": "Working with data",
        "body": [
          "A function groups code under a name. A parameter names information the function expects. An argument is the actual value passed on a call such as double(4). Variables assigned inside a function are usually local to that function.",
          "return sends a value back to the caller and exits the function. A function that reaches the end without an explicit return gives None. Compare printing a result inside the function with returning it and printing it where the function is called.",
          "Keep calculations separate from terminal input and output. Test calculations with assert, which raises an error if the condition is false. Start with a normal case and a boundary case. Record a failed case and what you changed."
        ],
        "practice": [
          "area.py — Define rectangle_area(length, width) and return the product. Check (8, 5) gives 40 and (0, 7) gives 0.",
          "convert.py — Define celsius_to_fahrenheit(celsius). Return the result and format it outside the function. Check 0, 100, and −40.",
          "vowel_count.py — Define count_vowels(text) for the letters a, e, i, o, u ignoring case. Expect 5 for “Education” and 0 for an empty string.",
          "discount.py — Define final_price(amount, percent) for a valid rate from 0 to 100. Check (500, 10) gives 450 and (500, 100) gives 0.",
          "marks_functions.py — Refactor the previous lesson’s marks program into average_score, top_students, and print_report. Return None for the average of no marks and [] for no top students.",
          "search.py — Define find_matches(items, query) to return all strings containing the query ignoring case. Check “ap” matches “Apple” and “grape” and misses “pear”.",
          "function_tests.py — Choose one function you wrote today and write four assert checks in the same file as a copy of the function. Include a normal, boundary, empty or zero, and mixed case when applicable."
        ],
        "code": "def double(number):\n    return number * 2\n\nprint(double(4))",
        "input": "",
        "expected": "8",
        "quiz": [
          "How does a function give its calculation to the caller?",
          [
            "print it",
            "Assign it to a local variable",
            "Return it"
          ],
          2,
          "return passes a value to the caller. Printing writes text to the output stream."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Return the average",
          "prompt": "Define average_score(marks) to take a list of numbers and return its average. Return None for an empty list.",
          "starter": "def average_score(marks):\n    pass",
          "hint": "Handle the empty list before dividing sum(marks) by len(marks).",
          "cases": [
            {
              "label": "Three marks",
              "responses": [],
              "expected": null,
              "assertions": "assert average_score([80, 70, 90]) == 80"
            },
            {
              "label": "Fractional result",
              "responses": [],
              "expected": null,
              "assertions": "assert average_score([1, 2]) == 1.5"
            },
            {
              "label": "Empty",
              "responses": [],
              "expected": null,
              "assertions": "assert average_score([]) is None"
            }
          ],
          "solution": "def average_score(marks):\n    if not marks:\n        return None\n    return sum(marks) / len(marks)"
        }
      },
      {
        "title": "Text files, paths, and persistence",
        "summary": "Saving and reading text",
        "group": "Files and reliability",
        "body": [
          "Working memory disappears when the program exits. A file can hold data across runs. Use with open(...) to close a file when the block ends. Read mode r opens an existing file, write mode w replaces its contents, and append mode a adds new content at the end.",
          "Use encoding=\"utf-8\" for text. A newline is represented by \"\\n\" in a Python string. Read lines with a loop or read the entire file with .read(). Use .strip() where surrounding whitespace is incidental.",
          "A path relative to the terminal depends on where the command starts. Path(__file__).with_name(\"notes.txt\") locates notes.txt beside the script. Use the prepared root .gitignore rules for generated .txt and .json practice data. Keep sample inputs inside the scripts or in Markdown."
        ],
        "practice": [
          "write_message.py — Create message.txt beside the script with two lines. Read it back and print one line at a time. Run twice and confirm exactly two lines remain.",
          "append_log.py — Ask for one message and append it with a newline to activity.txt. Run twice with different messages. Read back both in order.",
          "line_count.py — Create a sample file with three lines, including one blank line. Report total lines and nonblank lines. Expect 3 and 2.",
          "word_total.py — Write “one two” and “three” on separate lines, then read and count words by splitting on whitespace. Expect 3.",
          "number_file.py — Write 8, 2, and 5 on separate lines. Read each line, convert to int, and report 15. Add a blank line and skip it.",
          "notes.py — Build a menu that adds a note, lists saved notes, or quits. Open the file in append mode at startup to ensure it exists. Add two notes, reopen, and confirm both appear.",
          "copy_text.py — Create a source text file, write its contents to a second file, and verify equality. Include a non-ASCII word such as café."
        ],
        "code": "from pathlib import Path\npath = Path(__file__).with_name(\"demo.txt\")\nwith path.open(\"w\", encoding=\"utf-8\") as file:\n    file.write(\"Hello\\n\")",
        "input": "",
        "expected": "",
        "quiz": [
          "Which mode adds text to the end of an existing file?",
          [
            "r",
            "a",
            "w"
          ],
          1,
          "Append mode adds new text at the end. Write mode replaces prior contents."
        ],
        "level": "Foundation"
      },
      {
        "title": "Exceptions, validation, and debugging",
        "summary": "Graceful failures and retries",
        "group": "Files and reliability",
        "body": [
          "A traceback lists the calls leading to an error. Start with the final line for the exception type and message, then find the first relevant line in your own script. Reproduce the failure with the smallest input you can.",
          "Use try around the operation that can fail and except for a specific exception. int(\"abc\") raises ValueError, division by zero raises ZeroDivisionError, and reading an absent file raises FileNotFoundError. Handle input errors at the point where you can tell the user how to proceed.",
          "Validation checks your program's rules. The conversion int(\"-2\") succeeds, but an age of −2 still violates your rules. Use a condition for invalid ranges. If a menu option fails, explain the accepted input and let the user try again."
        ],
        "practice": [
          "whole_number.py — Keep asking for an integer until conversion succeeds. Test abc, blank text, then 7. Expect two friendly retry messages and 7.",
          "valid_age.py — Read an integer from 0 through 120. Separate non-integer input from out-of-range values. Check abc, −1, 121, then 18.",
          "safe_division.py — Ask for two integers. Handle conversion failure and a zero divisor. Check 4 and 0, abc and 2, and finally 8 and 2.",
          "read_optional.py — Read optional.txt beside the script. If it is missing, display “No file yet”. Create it with a line and confirm that line prints next time.",
          "safe_notes.py — Copy the previous notes program. List before the first note and handle FileNotFoundError. Convert menu choices to integers and handle ValueError. Also handle an integer outside the menu.",
          "parse_scores.py — Loop through [\"10\", \"bad\", \"20\", \"\", \"0\"]. Convert valid values and count invalid entries. Expect the accepted values [10, 20, 0] and two invalid entries.",
          "debug_notes.md — Record a failing input for safe_notes.py, the exception type, the relevant line, your fix, and the result when you retest it. Include a note containing café."
        ],
        "code": "try:\n    choice = int(\"abc\")\nexcept ValueError:\n    print(\"Enter a whole number.\")",
        "input": "",
        "expected": "Enter a whole number.",
        "quiz": [
          "Which exception does int('abc') raise?",
          [
            "FileNotFoundError",
            "ValueError",
            "ZeroDivisionError"
          ],
          1,
          "The kind of input is accepted, but its text cannot represent an integer."
        ],
        "level": "Foundation",
        "challenge": {
          "title": "Ask until valid",
          "prompt": "Read a value with input() until it converts to an integer. Print Try again for each invalid value and print the first valid integer.",
          "starter": "while True:\n    raw = input()\n    # Try to convert the value.",
          "hint": "Catch ValueError and continue the loop. Break after printing a valid integer.",
          "cases": [
            {
              "label": "One invalid response",
              "responses": [
                "bad",
                "3"
              ],
              "expected": "Try again\n3",
              "assertions": ""
            },
            {
              "label": "More than one invalid response",
              "responses": [
                "",
                "no",
                "-2"
              ],
              "expected": "Try again\nTry again\n-2",
              "assertions": ""
            }
          ],
          "solution": "while True:\n    raw = input()\n    try:\n        number = int(raw)\n    except ValueError:\n        print(\"Try again\")\n        continue\n    print(number)\n    break"
        }
      },
      {
        "title": "Modules, imports, and virtual environments",
        "summary": "Organise code into reusable files and keep project dependencies separate.",
        "group": "Files and reliability",
        "body": [
          "A module is an importable unit of Python code. Put reusable functions in a .py file such as conversions.py and use import conversions or from conversions import celsius_to_fahrenheit. Choose a module name that does not shadow standard-library names such as json.py or math.py.",
          "Python runs a module’s top-level statements the first time it imports that module in a process. Protect prompts and commands with if __name__ == \"__main__\": followed by a call to main(). When Python runs the file directly, the guard is true. When another file imports it, the guard keeps the prompts from starting.",
          "The standard library ships with Python. A third-party package needs installation. In a local shell, use python3 -m venv .venv to create a project environment. On macOS or Linux, activate it with source .venv/bin/activate. On Windows PowerShell, when permitted by your shell policy, use .venv\\Scripts\\Activate.ps1. Reuse the same environment when running the project and install only its declared dependencies."
        ],
        "code": "from math import ceil\n\ndef boxes_needed(items, capacity):\n    return ceil(items / capacity)\n\nif __name__ == \"__main__\":\n    print(boxes_needed(17, 5))",
        "input": "",
        "expected": "4",
        "practice": [
          "conversions.py — Write a Celsius conversion function with no input prompt at import time.",
          "run_conversion.py — In your local editor, create this file beside conversions.py. Import your function and print the result for 0°C.",
          "random_example.py — Import random and pick a number with randint(1, 3). Print whether it is between 1 and 3 inclusive.",
          "path_example.py — Import Path from pathlib and print Path(\"lesson.txt\").suffix. Expect .txt.",
          "Setup check — In a local terminal, create a virtual environment in a disposable folder. Run its Python command with --version."
        ],
        "quiz": [
          "Which guard keeps a command-line menu from starting on import?",
          [
            "if __name__ == \"__main__\":",
            "if __name__ == \"__import__\":",
            "if __file__ == \"__main__\":"
          ],
          0,
          "Python sets __name__ to \"__main__\" for the entry script. An imported module receives its module name."
        ],
        "level": "Foundation"
      },
      {
        "title": "Classes, instances, and methods",
        "summary": "Group related state and behavior when a program needs it.",
        "group": "Files and reliability",
        "body": [
          "A class defines an object’s behavior and the attributes it can use. An instance is one object created by that class. Python calls __init__ when it initialises a new instance. In an instance method, self refers to the particular object receiving the call.",
          "Store per-object state with self.attribute. A method can read or change those attributes. A class-level list is shared unless an instance overrides it, so initialise per-object lists inside __init__. Construct two objects to test that changing one leaves the other alone.",
          "Functions and dictionaries are often sufficient for small scripts, including this course’s capstone. Classes help when a group of attributes and operations travels together through a larger program. Start with a clear data model and add a class when it makes that model easier to use."
        ],
        "code": "class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self):\n        self.value += 1\n\nfirst = Counter()\nsecond = Counter()\nfirst.increment()\nprint(first.value, second.value)",
        "input": "",
        "expected": "1 0",
        "practice": [
          "counter.py — Add reset() to the example. After two increments and a reset, expect a value of 0.",
          "rectangle_object.py — Make a Rectangle with width, height, and an area() method. Test Rectangle(8, 5) and Rectangle(0, 5).",
          "todo_list.py — Make a class with a separate list for each instance and an add() method. Show that adding to one list leaves a second empty.",
          "temperature_object.py — Store Celsius in an instance and add a method that returns Fahrenheit. Check 0°C and 100°C.",
          "compare_models.md — Explain how a dictionary and a class could both represent an expense. Identify one choice you would make for a small script."
        ],
        "quiz": [
          "Where should an empty list that belongs to each instance be created?",
          [
            "As a mutable class attribute",
            "In __init__ as self.items = []",
            "As a global variable"
          ],
          1,
          "Creating the list inside __init__ gives each instance its own list."
        ],
        "level": "Foundation"
      },
      {
        "title": "Expense tracker — a working menu",
        "summary": "Capstone, part 1",
        "group": "Build an expense tracker",
        "body": [
          "The capstone is an expense tracker for whole rupees. Write a menu offering add, list, and quit. Model an expense as a dictionary with description, category, and amount_rupees. Use a list to hold multiple records. Menu input, record validation, and output each have a distinct job.",
          "Write one function at a time. Start with a position-independent example such as creating a record for Lunch, Food, and 120. Then loop over two records and print them. Once those pieces work, connect them to the menu.",
          "Use integer rupees throughout this beginner project. A zero or negative amount is invalid. Reject empty descriptions and categories after stripping whitespace. Include an if __name__ == \"__main__\": block around the call to main() so later tests can import calculations without starting the menu."
        ],
        "practice": [
          "expense_tracker.py — Build the capstone in one file. Start with an empty list and keep records in memory in this lesson. The menu must keep running until the user selects quit.",
          "In the same script — Implement make_expense(description, category, amount_rupees). Require nonblank text and a positive integer. Choose a clear contract such as raising ValueError for invalid field values.",
          "In the same script — Implement show_expenses(expenses). Display “No expenses yet” for an empty list. Otherwise list description, category, and amount in rupees for every entry.",
          "In the same script — Build the add flow. Read three inputs, convert the amount, call make_expense, and append only after validation succeeds.",
          "In the same script — Handle unknown choices and invalid amounts. Check 0, −5, abc, and 12.50. Verify the menu stays open and the rejected inputs add no records.",
          "sample_run.md — Record the empty list, one bad entry, and two valid entries. Use Lunch / Food / 120 and Bus / Travel / 30.",
          "Optional extension — Number each listed expense starting at 1 using enumerate(expenses, start=1). Confirm repeats receive different row numbers."
        ],
        "code": "expenses = []\nexpenses.append({\"description\": \"Bus\", \"category\": \"Travel\", \"amount_rupees\": 30})\nprint(expenses[0][\"amount_rupees\"])",
        "input": "",
        "expected": "30",
        "quiz": [
          "What structure suits multiple expenses with named fields?",
          [
            "One string",
            "A list of dictionaries",
            "A list of only amounts"
          ],
          1,
          "The list preserves multiple records, and each dictionary groups the fields of one expense."
        ],
        "level": "Build a first project"
      },
      {
        "title": "Expense tracker — JSON storage",
        "summary": "Capstone, part 2",
        "group": "Build an expense tracker",
        "body": [
          "JSON is a text format that can represent lists, dictionaries with string keys, strings, and integers. json.dump(value, file) writes data, and json.load(file) reads it back. A missing file is a normal first-run condition. A malformed file needs an error message that helps the user find it.",
          "Use an explicit path beside the script and open it with UTF-8. Use a load_expenses(path) function and a save_expenses(path, expenses) function. Passing the path as a parameter lets you exercise the storage functions on disposable data.",
          "Keep the program from overwriting a file it could not read. Catch json.JSONDecodeError specifically. An empty JSON list, [], is a valid file. Check that the loaded value is a list of records with the expected fields before showing or adding expenses."
        ],
        "practice": [
          "expense_tracker.py — Copy the previous lesson’s version into this lesson’s folder. On startup, load expenses.json beside the current script. Return an empty list for a missing file.",
          "In the same script — Save the list after valid additions. Use json.dump with indent=2 so you can inspect it in the editor. Confirm two saved records persist after reopening.",
          "In the same script — Reject malformed JSON and exit before saving. Try a file containing only { and verify it is preserved byte for byte.",
          "In the same script — Reject a valid JSON object such as {\"food\": 10} because the program expects a list. Also reject entries with missing fields or a nonpositive amount.",
          "In the same script — Try [] as a valid file. Then try a UTF-8 description containing café and verify it survives a restart.",
          "test_notes.md — Write expected and actual results for missing, empty-list, malformed, wrong-shaped, and valid files. Note the name of the generated file and verify it is ignored by Git.",
          "Optional extension — Add a friendly message if the JSON file cannot be read due to an OSError. Include its path to help diagnose the problem."
        ],
        "code": "import json\ntext = json.dumps([{\"amount_rupees\": 30}])\nprint(json.loads(text)[0][\"amount_rupees\"])",
        "input": "",
        "expected": "30",
        "quiz": [
          "What should happen if saved JSON is malformed?",
          [
            "Overwrite it immediately",
            "Treat it as a successful empty load",
            "Report the error and preserve the file"
          ],
          2,
          "Preserving the file keeps the original data available for inspection or recovery."
        ],
        "level": "Build a first project"
      },
      {
        "title": "Expense tracker — totals and tests",
        "summary": "Capstone, part 3",
        "group": "Build an expense tracker",
        "body": [
          "A pure calculation can take values and return an answer without using input, print, or files. That makes it quick to test. Write total_rupees(expenses) as a sum of each record's amount, and keep its menu display outside the calculation.",
          "Category totals reuse the same counting pattern you used with dictionaries. Use a dictionary of running amounts and add each record's amount to that category. Choose a consistent category convention and explain it in a comment or README.",
          "Use assert statements in a separate script. When testing invalid inputs, check that the expected exception is raised. A temporary directory from tempfile.TemporaryDirectory can hold generated test files and clean them up when the context block exits."
        ],
        "practice": [
          "expense_tracker.py — Copy the previous lesson’s version. Add a totals menu item. Implement total_rupees(expenses) and check that [] returns 0 and Lunch 120 plus Bus 30 returns 150.",
          "In the same script — Implement totals_by_category(expenses). For Food 120, Travel 30, and Food 20, expect {\"Food\": 140, \"Travel\": 30}.",
          "In the same script — Show the total and per-category totals. Check the empty-state label and check that displaying the report never changes the records.",
          "test_expense_tracker.py — Import the two calculations and make_expense. Check an empty list, one record, and multiple records including repeated categories.",
          "In the test script — Verify make_expense rejects blank descriptions, zero, and negative amounts. Use try/except ValueError and fail the test if the expected exception does not occur.",
          "In the test script — Use a temporary path to save and load two records and assert equality. Also check that loading a missing file returns [].",
          "test_notes.md — Record the automated test command and a manual run adding two expenses, restarting, and checking the total. Include any bug you fixed."
        ],
        "code": "def total_rupees(expenses):\n    return sum(record[\"amount_rupees\"] for record in expenses)\n\nassert total_rupees([]) == 0\nassert total_rupees([{\"amount_rupees\": 120}, {\"amount_rupees\": 30}]) == 150\nprint(\"Checks passed\")",
        "input": "",
        "expected": "Checks passed",
        "quiz": [
          "What is an appropriate test for an empty expense list?",
          [
            "The total is zero",
            "The total equals the last expense",
            "The function asks for a new expense"
          ],
          0,
          "The sum of an empty sequence is zero, and the total function should work without input prompts."
        ],
        "level": "Build a first project"
      },
      {
        "title": "Final review, README, and demonstration",
        "summary": "Capstone, part 4",
        "group": "Build an expense tracker",
        "body": [
          "A fresh run checks assumptions that a long-running workspace can hide. Start from an empty data file state and use only the commands listed in your README. You should be able to explain the data structure, the validation steps, and when the program reads and writes data.",
          "Review your functions for clear responsibilities. Trace an amount entered at the menu through integer conversion, record validation, append, JSON storage, reloading, and total calculation. Identify where a bad amount stops that flow.",
          "A README should tell a new reader what the program does, what Python command runs it, and what to expect. Provide sample terminal input and output, and describe how to handle a malformed data file without losing it."
        ],
        "practice": [
          "expense_tracker.py — Copy the latest version and check a full run from no saved file. Add Lunch / Food / 120 and Bus / Travel / 30, restart, and confirm the total is 150.",
          "test_expense_tracker.py — Copy the tests. Run them against the final script, then add one useful edge case you missed earlier and note what it checks.",
          "README.md — Write the run and test commands from the repository root, describe the menu and storage, and show an example run with expected totals.",
          "demo_notes.md — Explain in your own words why expenses are a list of dictionaries and why totals are calculated in a separate function.",
          "In the final script — Test a rejected expense and confirm the saved record count stays the same after restarting. Record the result as evidence in demo_notes.md.",
          "After pushing — Verify both files from a clean clone or ask your mentor to run the README commands on the pushed branch. Confirm the final folder is visible on GitHub.",
          "For your mentor demo — Show one successful entry, one invalid entry, the total, and a restart. Point to one test and explain what would fail if its expectation were wrong."
        ],
        "code": "def make_expense(description, amount_rupees):\n    if not description.strip() or amount_rupees <= 0:\n        raise ValueError(\"Enter a description and a positive amount.\")\n    return {\"description\": description.strip(), \"amount_rupees\": amount_rupees}\n\nprint(make_expense(\"Lunch\", 120))",
        "input": "",
        "expected": "{'description': 'Lunch', 'amount_rupees': 120}",
        "quiz": [
          "What should a clean verification start from?",
          [
            "A copy containing private saved data",
            "The submitted code and the README commands",
            "A terminal with variables from yesterday"
          ],
          1,
          "A new learner should be able to run the submitted application from its instructions."
        ],
        "level": "Build a first project"
      },
      {
        "title": "Strings and parsing",
        "body": [
          "Strings are immutable. A method such as strip(), replace(), or upper() returns a new string. Remember to assign the returned value when you want to keep it. Indexing returns a character, and slicing returns a substring. Python indexes Unicode code points, so len() need not match the count of visible characters in text with combining marks.",
          "Split a line with split(separator) when the separator is known. For one split, use partition() to get the left text, separator, and right text in a fixed three-item result. split() with no separator collapses whitespace. join() assembles strings with a separator and is useful for turning a list into a line.",
          "Normalize inputs separately from validating them. For example, strip spaces around a name and check that something remains. Use casefold() for many user-facing caseless comparisons, and keep an original display value if you need to show what the user typed."
        ],
        "practice": [
          "Parse \"  Travel, 30 \" into a category and an amount. Test input missing a comma and input with an empty amount.",
          "Build a slug from a short title by trimming it, lowercasing it, and joining its words with hyphens. Check \"  Python   Basics \" gives python-basics.",
          "Count case-insensitive occurrences of complete words in a sentence. State how your program treats commas and periods."
        ],
        "code": "line = \"  Food , 120 \"\ncategory, amount = (part.strip() for part in line.split(\",\"))\nprint(category)\nprint(int(amount))",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Turn messy input into structured data using explicit string rules.",
        "quiz": [
          "Which method joins a list of strings with commas?",
          [
            "\",\".join(items)",
            "items.join(\",\")",
            "items.split(\",\")"
          ],
          0,
          "Call join on the separator string and pass the strings to it."
        ],
        "expected": "Food\n120",
        "challenge": {
          "title": "Parse an expense line",
          "prompt": "Define parse_line(text) to return a (category, amount) tuple from a line like \" Food , 120 \". Strip spaces and convert amount to int.",
          "starter": "def parse_line(text):\n    pass",
          "hint": "Split the input once at a comma, then strip both parts.",
          "cases": [
            {
              "label": "Padded fields",
              "responses": [],
              "expected": null,
              "assertions": "assert parse_line(\" Food , 120 \") == (\"Food\", 120)"
            },
            {
              "label": "Whole zero",
              "responses": [],
              "expected": null,
              "assertions": "assert parse_line(\"Travel,0\") == (\"Travel\", 0)"
            }
          ],
          "solution": "def parse_line(text):\n    category, amount = text.split(\",\", 1)\n    return category.strip(), int(amount.strip())"
        }
      },
      {
        "title": "Number accuracy and money",
        "body": [
          "A float stores a binary approximation. Most decimal fractions have no finite binary representation. Use math.isclose() with appropriate tolerances for approximate measurements. A formatted value can look exact while the value used in calculations remains approximate.",
          "For money, pick a representation that matches the rules. Integer minor units work well when the currency has a fixed minor unit. Decimal built from an input string preserves its decimal digits, and quantize() makes an explicit rounding step possible. Decimal(0.1) starts from a float approximation, so use Decimal(\"0.1\") for exact decimal intent.",
          "Division, taxes, and discounts can produce fractional minor units. Decide when to round and how to distribute any remainder. For a bill of 1001 paise split three ways, dividing into quotient and remainder yields two shares of 334 and one of 333, preserving the total."
        ],
        "practice": [
          "Split 1001 paise among three people. Print the individual shares and assert that the sum is 1001.",
          "Compare the result of adding 0.1 three times with 0.3 using equality and math.isclose().",
          "Choose and document a rounding rule for a 7.5% discount. Test a value with exactly half a minor unit."
        ],
        "code": "import math\nprint(0.1 + 0.2 == 0.3)\nprint(math.isclose(0.1 + 0.2, 0.3))\nshares, remainder = divmod(1001, 3)\nprint(shares, remainder)",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Understand rounding, floating-point approximation, and exact representations.",
        "quiz": [
          "Why construct a Decimal from a string for money?",
          [
            "It prevents division",
            "It starts from the written decimal digits",
            "It rounds every value to two places automatically"
          ],
          1,
          "A string preserves decimal intent and avoids starting with a binary approximation."
        ],
        "expected": "False\nTrue\n333 2"
      },
      {
        "title": "Mutation, copying, and object identity",
        "body": [
          "Assignment binds names to objects. If two names refer to one list, modifying it through either name changes the same object. Equality with == compares values, while is asks whether two references point to the same object. Use is None to test for the single None object.",
          "A shallow copy creates a new outer container, while inner objects can still be shared. copy.deepcopy() recursively copies many nested objects. Copy deliberately. For simple records, constructing a fresh dictionary can communicate which values you want to retain.",
          "Default parameter values are evaluated when a function is defined. A mutable default value, such as [], can therefore be reused across calls. Give the parameter a default of None and create a fresh list inside the function when the caller supplies no list."
        ],
        "practice": [
          "Write a function that returns a new list with an added value while leaving its input list unchanged.",
          "Fix def add_note(note, notes=[]) so two calls without an explicit list each return one note.",
          "Compare a shallow copy and a deep copy after changing an inner dictionary."
        ],
        "code": "a = [[1], [2]]\nb = a.copy()\nb[0].append(9)\nprint(a)\nprint(a is b)",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Learn when edits affect a second variable and avoid shared default state.",
        "quiz": [
          "After a shallow copy of a list of lists, what is shared?",
          [
            "The outer list itself",
            "No objects",
            "The inner lists"
          ],
          2,
          "A shallow copy changes the outer container but keeps references to its elements."
        ],
        "expected": "[[1, 9], [2]]\nFalse"
      },
      {
        "title": "Function signatures and scope",
        "body": [
          "Parameters describe what a function accepts. Positional arguments fill parameters by order. Keyword arguments name the parameter. Defaults make common calls shorter. A bare * in a signature makes following parameters keyword-only, which can clarify a call whose extra arguments are flags or units.",
          "*args gathers extra positional arguments into a tuple. **kwargs gathers extra named arguments into a dictionary. Accept explicit parameters when you know what your function requires. Use flexible signatures when you genuinely need to forward or accept a variable number of arguments.",
          "A statement that assigns a name inside a function normally makes that name local. Inner functions can read names from the enclosing function. Prefer passing dependencies as arguments and returning results when a local calculation does not need to update shared state."
        ],
        "practice": [
          "Design a keyword-only tax rate parameter and call the function with its default and a custom rate.",
          "Implement total(*numbers) using sum(). Check zero arguments and three arguments.",
          "Separate a menu command that gathers input from a pure calculation that receives ordinary values."
        ],
        "code": "def shipping(subtotal, *, rate=0.1):\n    return round(subtotal * rate, 2)\n\nprint(shipping(200))\nprint(shipping(200, rate=0.05))",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Design functions with readable arguments and predictable dependencies.",
        "quiz": [
          "In def shipping(amount, *, rate=0.1), how do you pass a custom rate?",
          [
            "shipping(200, rate=0.05)",
            "shipping(200, 0.05)",
            "shipping(rate=0.05)"
          ],
          0,
          "The bare * makes rate keyword-only. amount still needs an argument."
        ],
        "expected": "20.0\n10.0"
      },
      {
        "title": "Iterators and generators",
        "body": [
          "An iterable can provide an iterator. iter() gets an iterator, and next() advances it one item. A for loop handles StopIteration for you. Lists can create new iterators repeatedly. A single iterator remembers where it is and can be exhausted.",
          "A generator function contains yield. Calling it creates a generator without running its body to completion. Each next() resumes it until the next yield. Use a generator when you want to process large data one item at a time or stop early without building a full list.",
          "Generator expressions are a compact way to stream simple transformations. Do not consume a generator to count it and then expect to iterate its data again. For a file-backed generator, keep the file open only while you are iterating, and close or exhaust the generator when finished."
        ],
        "practice": [
          "Implement a generator that yields positive values from a mixed list. Test [0, -1, 3, 7].",
          "Write a generator for consecutive pairs from a list, then handle lists shorter than two items.",
          "Compare sum(n*n for n in range(1000)) with constructing a list first. Explain the memory difference."
        ],
        "code": "def squares(limit):\n    for n in range(limit):\n        yield n * n\n\nvalues = squares(4)\nprint(next(values))\nprint(list(values))\nprint(list(values))",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Process values lazily and understand one-pass consumption.",
        "quiz": [
          "What happens if you convert the same exhausted generator to a list again?",
          [
            "It returns the previous list",
            "You get an empty list",
            "It restarts automatically"
          ],
          1,
          "The generator's iterator state is exhausted, so nothing remains to consume."
        ],
        "expected": "0\n[1, 4, 9]\n[]",
        "challenge": {
          "title": "Yield positive values",
          "prompt": "Implement positives(items) as a generator yielding only values greater than zero.",
          "starter": "def positives(items):\n    # Add a loop and yield values that pass the filter.\n    pass",
          "hint": "Use yield inside an if value > 0 block.",
          "cases": [
            {
              "label": "Mixed values",
              "responses": [],
              "expected": null,
              "assertions": "from collections.abc import Iterator; result = positives([0, -1, 3, 7]); assert isinstance(result, Iterator); assert list(result) == [3, 7]"
            },
            {
              "label": "None positive",
              "responses": [],
              "expected": null,
              "assertions": "assert list(positives([0, -4])) == []"
            }
          ],
          "solution": "def positives(items):\n    for value in items:\n        if value > 0:\n            yield value"
        }
      },
      {
        "title": "Sorting, searching, and complexity",
        "body": [
          "Big-O describes how work grows with input size. A linear scan takes O(n) comparisons in the worst case. A loop over every pair usually takes O(n²). Python sorting typically takes O(n log n), and membership in a set is usually O(1) on average for ordinary hashable keys.",
          "Binary search discards half the remaining range each step and requires sorted input. Python's bisect_left() finds an insertion position. It does not guarantee the target already exists. Compare the returned index with the length and then check the value.",
          "Pick structures that match the operations you repeat. For one lookup in a tiny list, a scan is straightforward. For many membership checks, building a set once can make sense. Sorting once may pay off for repeated ordered queries, but measure if performance matters."
        ],
        "practice": [
          "Compare list and set membership for a collection of allowed names in a short explanation.",
          "Use bisect_left() to find where 6 fits in [1, 3, 7, 9]. Check targets below and above the range.",
          "Write a function that finds whether any number appears twice using a set of seen values."
        ],
        "code": "from bisect import bisect_left\nscores = [2, 5, 7, 10]\nfor target in (7, 8):\n    i = bisect_left(scores, target)\n    print(i < len(scores) and scores[i] == target)",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Estimate work as input grows and choose the simplest suitable algorithm.",
        "quiz": [
          "What must be true before using binary search?",
          [
            "The list has no duplicates",
            "The list has an even length",
            "The values are sorted using the comparison order"
          ],
          2,
          "Binary search relies on a consistent order to discard half the range."
        ],
        "expected": "True\nFalse",
        "challenge": {
          "title": "Find duplicate numbers",
          "prompt": "Write has_duplicate(items) to return True as soon as any value appears twice, otherwise False.",
          "starter": "def has_duplicate(items):\n    pass",
          "hint": "Track already-seen values in a set.",
          "cases": [
            {
              "label": "With duplicate",
              "responses": [],
              "expected": null,
              "assertions": "assert has_duplicate([4, 1, 4]) is True"
            },
            {
              "label": "All unique",
              "responses": [],
              "expected": null,
              "assertions": "assert has_duplicate([4, 1, 5]) is False"
            },
            {
              "label": "Empty",
              "responses": [],
              "expected": null,
              "assertions": "assert has_duplicate([]) is False"
            }
          ],
          "solution": "def has_duplicate(items):\n    seen = set()\n    for item in items:\n        if item in seen:\n            return True\n        seen.add(item)\n    return False"
        }
      },
      {
        "title": "Standard collections and grouping",
        "body": [
          "collections.Counter counts hashable items and supports most_common(). Its keys and counts behave like a mapping. Choose a tie rule if a displayed order matters. For text frequency counts, clean and tokenize the input before counting.",
          "defaultdict(list) initializes an empty list when an item is accessed with a missing key. This simplifies grouping by category. Reading with get() does not trigger the factory. A missing-key lookup via brackets changes the mapping, so be deliberate about read-only operations.",
          "deque makes appending and removing from either end efficient. Use it for a first-in, first-out queue. Lists are still convenient as stacks when you only append and pop from their right end."
        ],
        "practice": [
          "Count tags and print the two most frequent. Define a tie rule and test it.",
          "Group expenses into a dictionary of lists using defaultdict(list). Try an empty expense list.",
          "Simulate a ticket queue with three arrivals and two serviced tickets. Show the order of service."
        ],
        "code": "from collections import Counter, deque\nprint(Counter([\"git\", \"python\", \"git\"]).most_common(1))\nqueue = deque([\"first\", \"second\"])\nqueue.append(\"third\")\nprint(queue.popleft())",
        "input": "",
        "group": "Intermediate Python",
        "level": "Intermediate",
        "summary": "Use Counter, defaultdict, and deque for common data operations.",
        "quiz": [
          "Which structure suits a queue with frequent removals from the front?",
          [
            "deque",
            "tuple",
            "A plain string"
          ],
          0,
          "deque supports efficient operations at both ends."
        ],
        "expected": "[('git', 2)]\nfirst"
      },
      {
        "title": "Files, CSV, and data contracts",
        "body": [
          "CSV is text with rows and fields. A field containing a comma may be quoted. Use csv.reader or csv.DictReader to parse rules such as quoting and embedded commas. Splitting every line on commas fails on legitimate data.",
          "When reading or writing CSV files with Python's csv module, open them with newline=\"\" and a known encoding. DictReader uses the header as field names. Validate required headers and convert numeric fields before calculating totals. Keep row numbers when reporting bad data.",
          "Define whether one malformed row should reject the entire file or be reported and skipped. In an import feature, separate parsing from saving and test both successful and rejected imports. Avoid overwriting the source when handling errors."
        ],
        "practice": [
          "Parse a CSV with item,category,amount headers. Include a quoted description containing a comma.",
          "Reject a file that lacks its amount header. Report a useful error before summing.",
          "Allow valid rows and report bad amount rows with their line numbers. Test zero and empty cells according to your contract."
        ],
        "code": "import csv\nfrom io import StringIO\ntext = 'item,amount\\n\"Lunch, team\",120\\nBus,30\\n'\nrows = list(csv.DictReader(StringIO(text)))\nprint(rows[0][\"item\"])\nprint(sum(int(row[\"amount\"]) for row in rows))",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Read tabular input safely and validate each record at the boundary.",
        "quiz": [
          "Which operation handles quoted commas in CSV fields?",
          [
            "str.strip()",
            "csv.DictReader",
            "line.split(\",\")"
          ],
          1,
          "The CSV parser understands quoting and escaping rules."
        ],
        "expected": "Lunch, team\n150",
        "challenge": {
          "title": "Sum a CSV column",
          "prompt": "Define csv_total(text) to parse CSV with item and amount headers using csv.DictReader, then sum the integer amounts.",
          "starter": "import csv\nfrom io import StringIO\n\ndef csv_total(text):\n    pass",
          "hint": "DictReader(StringIO(text)) provides one dictionary per record.",
          "cases": [
            {
              "label": "Quoted field",
              "responses": [],
              "expected": null,
              "assertions": "assert csv_total('item,amount\\n\"Lunch, team\",120\\nBus,30\\n') == 150"
            },
            {
              "label": "No records",
              "responses": [],
              "expected": null,
              "assertions": "assert csv_total(\"item,amount\\n\") == 0"
            }
          ],
          "solution": "import csv\nfrom io import StringIO\n\ndef csv_total(text):\n    return sum(int(row[\"amount\"]) for row in csv.DictReader(StringIO(text)))"
        }
      },
      {
        "title": "Dates, times, and time zones",
        "body": [
          "date represents a civil date. datetime includes a time of day. timedelta represents a duration. Parse a documented format with date.fromisoformat() or datetime.fromisoformat() for ISO inputs. For custom formats, use datetime.strptime() and handle invalid dates.",
          "A timezone-aware datetime represents an instant with timezone information. A naive value lacks that context. Use aware UTC timestamps when comparing or storing events across locations, and convert them to a local zone for display. Do not attach a timezone with replace(tzinfo=...) if you mean to convert an existing instant.",
          "Calendar dates and elapsed durations differ across daylight-saving changes. Define whether a business rule means a date on a local calendar or an elapsed number of hours. Test month boundaries and leap days."
        ],
        "practice": [
          "Parse an ISO date and reject a nonexistent date such as 2025-02-29.",
          "Find the number of calendar days between 2024-02-28 and 2024-03-01.",
          "Convert two timestamps with different numeric offsets to UTC and check whether they represent the same instant."
        ],
        "code": "from datetime import date, timedelta, datetime, timezone\nstart = date.fromisoformat(\"2024-02-28\")\nprint(start + timedelta(days=1))\nstamp = datetime.fromisoformat(\"2026-01-01T05:30:00+05:30\")\nprint(stamp.astimezone(timezone.utc).isoformat())",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Represent dates explicitly and use a consistent timezone for stored instants.",
        "quiz": [
          "Which operation converts an aware datetime to UTC?",
          [
            "stamp.replace(tzinfo=timezone.utc)",
            "str(stamp)",
            "stamp.astimezone(timezone.utc)"
          ],
          2,
          "astimezone preserves the instant and changes its zone representation."
        ],
        "expected": "2024-02-29\n2026-01-01T00:00:00+00:00"
      },
      {
        "title": "Regular expressions",
        "body": [
          "A regular expression describes a text pattern. Use re.fullmatch() for a whole-field rule, re.search() for one occurrence, and re.finditer() for all non-overlapping matches with positions. A raw string such as r\"\\d+\" avoids double escaping many backslashes in Python literals.",
          "Character classes and quantifiers describe which characters may appear and how many times. Groups capture useful parts. Named groups help when parsing fields whose purpose is clearer than their numeric order. Use plain string operations for simple exact matches or fixed separators.",
          "Match the specification you actually have. For a simple ID, define ASCII digits and prefix explicitly. Test accepted examples, forbidden extra suffixes, and empty input. Avoid attempting an overly broad email or URL validator with one hand-written expression."
        ],
        "practice": [
          "Validate IDs that start with ORD- and end in exactly five ASCII digits.",
          "Extract all dollar amounts with two decimal digits from a short description and list the matches.",
          "Compare splitting a fixed format with a regex. Explain which would be clearer for a simple comma-separated line without quoting."
        ],
        "code": "import re\npattern = re.compile(r\"ITEM-(?P<number>[0-9]{4})\")\nfor value in (\"ITEM-0123\", \"ITEM-9\", \"ITEM-0123!\"):\n    match = pattern.fullmatch(value)\n    print(match[\"number\"] if match else \"invalid\")",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Use patterns for bounded text validation and extraction.",
        "quiz": [
          "Which method validates the entire field against a regex?",
          [
            "fullmatch()",
            "search()",
            "findall()"
          ],
          0,
          "fullmatch requires the pattern to match the entire string."
        ],
        "expected": "0123\ninvalid\ninvalid"
      },
      {
        "title": "Exceptions, context managers, and logging",
        "body": [
          "Catch an exception at the layer that knows how to handle it. Keep try blocks narrow so you can distinguish malformed input from unexpected bugs. Use raise SomeError(...) from original when a more useful error should retain its original cause.",
          "finally runs on success and when an exception leaves the try block. A context manager wraps setup and cleanup behind with. Files and many synchronization primitives already supply context managers. Use contextlib.contextmanager when a short generator can express the lifecycle clearly.",
          "Logging communicates what the program is doing to an operator. Use useful levels, avoid logging secrets or personal data, and choose messages that help diagnose state. A simple terminal tool can report expected validation errors to stderr and return a nonzero exit status."
        ],
        "practice": [
          "Write a context manager that records whether the wrapped code completed and performs cleanup on an exception.",
          "Wrap int() conversion in a function that raises a helpful ValueError with raise ... from ... and preserve both messages.",
          "Choose appropriate logging levels for starting an import, skipping an invalid row, and a program-ending error."
        ],
        "code": "from contextlib import contextmanager\n\n@contextmanager\ndef resource():\n    print(\"open\")\n    try:\n        yield \"ready\"\n    finally:\n        print(\"close\")\n\nwith resource() as state:\n    print(state)",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Preserve useful error context and clean up resources consistently.",
        "quiz": [
          "When does a finally block run?",
          [
            "Only if an except block catches an error",
            "When leaving its try, including after an error",
            "Only after successfully returning"
          ],
          1,
          "finally performs cleanup when control leaves the try block."
        ],
        "expected": "open\nready\nclose"
      },
      {
        "title": "Unit testing and debugging strategy",
        "body": [
          "A good test names one behavior, supplies known input, and checks an observable output. Use a normal case, a boundary case, and one invalid case when each represents a distinct behavior. Avoid asserting incidental implementation details that users cannot observe.",
          "unittest is in the standard library. A TestCase can assert equality and expected exceptions. Pass a temporary path or a test function as an explicit dependency instead of using your live files. Build each test's data independently so running one test does not change another.",
          "When a bug appears, reproduce it with the smallest failing input. Make the failure observable with a test or a deterministic sample. Fix the responsible code, rerun the targeted case, then rerun related cases. Avoid fixing a failure by weakening the expected result."
        ],
        "practice": [
          "Add one unit test for a category total with repeated items, and another for an empty list.",
          "Use assertRaises to check the parser rejects a negative amount.",
          "Reproduce a bug in a date parser, then turn it into a regression test before fixing the parser."
        ],
        "code": "import unittest\n\ndef subtotal(amounts):\n    return sum(amounts)\n\nclass SubtotalTests(unittest.TestCase):\n    def test_empty(self):\n        self.assertEqual(subtotal([]), 0)\n\n    def test_two_items(self):\n        self.assertEqual(subtotal([120, 30]), 150)\n\nresult = unittest.TextTestRunner(stream=__import__(\"io\").StringIO()).run(\n    unittest.defaultTestLoader.loadTestsFromTestCase(SubtotalTests)\n)\nprint(result.testsRun, result.wasSuccessful())",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Design behavior tests, isolate dependencies, and read failures.",
        "quiz": [
          "What makes a unit test useful?",
          [
            "It uses production files",
            "It always succeeds even if behavior changes",
            "It checks one observable behavior with known inputs"
          ],
          2,
          "A meaningful test names an expectation and can fail when the behavior changes."
        ],
        "expected": "2 True"
      },
      {
        "title": "Data classes and composition",
        "body": [
          "A dataclass can generate __init__, __repr__, and equality methods from annotated fields. It is useful for objects that primarily carry structured data. Type annotations document expected values. The runtime does not automatically validate the annotated types.",
          "Use field(default_factory=list) for a separate default list on each instance. A frozen dataclass prevents ordinary field reassignment. It does not recursively freeze mutable field values. Use tuples or other immutable values when the record really needs to be immutable.",
          "Composition means one object owns or uses another component. A report service might accept a repository that knows how to load expense rows. This separation lets you test the service with a small in-memory repository while the application uses a file or database."
        ],
        "practice": [
          "Represent an expense with a frozen dataclass and test equality for duplicate values.",
          "Design a component that accepts a loader function. Test it once with sample data and once with an empty loader result.",
          "Explain why field(default_factory=list) is useful when carrying mutable records."
        ],
        "code": "from dataclasses import dataclass, field\n\n@dataclass\nclass TaskList:\n    tasks: list[str] = field(default_factory=list)\n\nfirst = TaskList()\nsecond = TaskList()\nfirst.tasks.append(\"review\")\nprint(first.tasks)\nprint(second.tasks)",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Model domain data with small classes and compose components explicitly.",
        "quiz": [
          "What gives every dataclass instance a fresh list?",
          [
            "field(default_factory=list)",
            "A shared class-level empty list",
            "Using str as the annotation"
          ],
          0,
          "The factory runs separately when a new default value is needed."
        ],
        "expected": "['review']\n[]"
      },
      {
        "title": "Type hints, protocols, and interfaces",
        "body": [
          "Type hints communicate what values functions accept and return. Use list[str] for a list of strings and str | None when a value can be missing. Guard a missing value before calling a string method. Annotations by themselves do not convert data or enforce the contract at runtime.",
          "Prefer interfaces that express what a function actually needs. If it only loops, annotate an Iterable. If it also uses len() and position, use a sequence interface. This keeps the function useful with multiple input types.",
          "A Protocol describes methods or attributes an implementation must provide for static checking. Use one when distinct implementations naturally share an interface. For runtime input from files or APIs, still validate types and fields at the boundary."
        ],
        "practice": [
          "Annotate a lookup that returns a record or None. Show how a caller handles both outcomes.",
          "Write a typed function accepting Iterable[int] and test both a list and a generator.",
          "Sketch a Protocol for an expense loader, then write two implementations that meet it."
        ],
        "code": "from collections.abc import Iterable\n\ndef count_nonempty(names: Iterable[str]) -> int:\n    return sum(bool(name.strip()) for name in names)\n\nprint(count_nonempty([\"Asha\", \"\", \"  \", \"Dev\"]))\nprint(count_nonempty((\"Mira\", \"Dev\")))",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Describe contracts so callers and tools can catch mismatches.",
        "quiz": [
          "Do ordinary type annotations automatically validate input at runtime?",
          [
            "Only when you return None",
            "No",
            "Yes, for all types"
          ],
          1,
          "Annotations help readers and static analysis. Boundary validation remains explicit."
        ],
        "expected": "2\n2",
        "challenge": {
          "title": "Typed search",
          "prompt": "Define find_amount(category, totals) with a str category, a dict[str, int] totals parameter, and an int | None return annotation. Return the stored value or None.",
          "starter": "def find_amount(category: str, totals: dict[str, int]) -> int | None:\n    pass",
          "hint": "Dictionary get() uses None as the default if you omit the second argument.",
          "cases": [
            {
              "label": "Known category",
              "responses": [],
              "expected": null,
              "assertions": "assert find_amount(\"Food\", {\"Food\": 120}) == 120"
            },
            {
              "label": "Missing category",
              "responses": [],
              "expected": null,
              "assertions": "assert find_amount(\"Travel\", {\"Food\": 120}) is None"
            },
            {
              "label": "Zero is valid",
              "responses": [],
              "expected": null,
              "assertions": "assert find_amount(\"Food\", {\"Food\": 0}) == 0"
            }
          ],
          "solution": "def find_amount(category: str, totals: dict[str, int]) -> int | None:\n    return totals.get(category)"
        }
      },
      {
        "title": "Command-line applications",
        "body": [
          "argparse creates command-line interfaces from declared positional and optional arguments. Use meaningful names, help text, and types for conversion. Its parser handles usage and common invalid arguments. Use explicit validation for rules such as amount > 0.",
          "Program output intended for another tool belongs on stdout. Diagnostics are normally written to stderr. Exit code zero indicates success, and nonzero indicates an error. Keep a main(argv=None) function that accepts an explicit argument list for testing.",
          "Design commands so a user can discover usage through --help. For subcommands such as add, list, and total, define which inputs each requires. Keep command parsing separate from storage and calculation so they are testable independently."
        ],
        "practice": [
          "Build a CLI that accepts a title and a --count flag. Try a missing title and a non-integer count.",
          "Add subcommands to an expense CLI for add and total. Show what --help displays for each.",
          "Define a nonzero exit for invalid input and keep the error message separate from normal output."
        ],
        "code": "import argparse\nparser = argparse.ArgumentParser(prog=\"expenses\")\nparser.add_argument(\"amount\", type=int)\nparser.add_argument(\"--category\", default=\"General\")\nargs = parser.parse_args([\"120\", \"--category\", \"Food\"])\nprint(args.category, args.amount)",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Build discoverable commands with argument validation and useful exit behavior.",
        "quiz": [
          "Why make main accept an argument list?",
          [
            "It disables --help",
            "It prevents input validation",
            "Tests can call it with known arguments"
          ],
          2,
          "Explicit argument lists make CLI behavior deterministic in tests."
        ],
        "expected": "Food 120"
      },
      {
        "title": "HTTP, JSON APIs, and reliability",
        "body": [
          "An HTTP request has a method, URL, and headers. A response carries a status code, headers, and a body. A successful response can still contain unexpected data, so validate required fields before using them. For a JSON API, decode the body and check the shape of the decoded value.",
          "Real requests need timeouts. Handle transport failures separately from HTTP errors and malformed JSON. Retrying every request can duplicate operations that change state. Retrying read-only operations with a bounded delay is often safer. Respect service limits and Retry-After when applicable.",
          "This example uses a stored response body. Test parsing against fixtures before connecting a client to a real API. Keep API tokens out of source and output. A browser runner may have network restrictions, so practise local HTTP integration with an approved endpoint."
        ],
        "practice": [
          "Parse a fixture with two records and reject an object missing the requested list.",
          "Write a fake client that returns a malformed body and confirm your program reports a useful error.",
          "Sketch which errors an API client would retry and explain which requests require idempotency."
        ],
        "code": "import json\n\ndef read_prices(body):\n    data = json.loads(body)\n    if not isinstance(data, dict) or not isinstance(data.get(\"items\"), list):\n        raise ValueError(\"Expected an items list\")\n    return [item[\"price\"] for item in data[\"items\"]]\n\nprint(read_prices('{\"items\":[{\"price\":120},{\"price\":30}]}'))",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Read an API response carefully and handle failure paths.",
        "quiz": [
          "Which check is still needed after a successful HTTP status?",
          [
            "Validate the payload shape",
            "Skip decoding any body",
            "Assume every expected field is present"
          ],
          0,
          "Success at the transport layer does not establish the application's data contract."
        ],
        "expected": "[120, 30]"
      },
      {
        "title": "SQLite, parameterized queries, and transactions",
        "body": [
          "Tables store rows with named columns. SELECT retrieves data and INSERT adds rows. sqlite3 is in Python's standard library. Use placeholders and pass parameters separately from the SQL so the driver can treat user values as data.",
          "Transactions group operations that must succeed together. A transaction may commit all its changes together or roll them back after an error. Define the boundary to match the business operation, such as transferring a value between two records.",
          "An in-memory SQLite database is useful for tests. A file-backed database preserves data between program runs. Keep database setup and queries in a storage module, and test both an empty database and one with multiple records."
        ],
        "practice": [
          "Store three expenses in memory and retrieve only one category with a parameterized SELECT.",
          "Write a transaction that inserts two records and confirm neither remains if the second step deliberately raises an error.",
          "Separate table setup, add, list, and total functions. Test them on an in-memory database."
        ],
        "code": "import sqlite3\nfrom contextlib import closing\n\nwith closing(sqlite3.connect(\":memory:\")) as db:\n    with db:\n        db.execute(\"CREATE TABLE expenses (name TEXT, amount INTEGER)\")\n        db.execute(\"INSERT INTO expenses VALUES (?, ?)\", (\"Lunch\", 120))\n        db.execute(\"INSERT INTO expenses VALUES (?, ?)\", (\"Bus\", 30))\n    print(db.execute(\"SELECT SUM(amount) FROM expenses\").fetchone()[0])",
        "input": "",
        "group": "Applied Python",
        "level": "Applied",
        "summary": "Store structured data and make related writes atomic.",
        "quiz": [
          "How should a user-provided value enter a query?",
          [
            "By concatenating it after a quote",
            "Through a parameter placeholder",
            "By formatting it into SQL text"
          ],
          1,
          "Parameter binding keeps the value separate from the structure of the query."
        ],
        "expected": "150",
        "challenge": {
          "title": "Find a category total",
          "prompt": "Write category_total(db, category) to query the expenses table with a bound parameter. The table contains category TEXT and amount INTEGER. Return zero when no rows match.",
          "starter": "def category_total(db, category):\n    pass",
          "hint": "Use SELECT COALESCE(SUM(amount), 0) ... WHERE category = ? and supply (category,) separately.",
          "cases": [
            {
              "label": "Food and empty categories",
              "responses": [],
              "expected": null,
              "assertions": "import sqlite3; db = sqlite3.connect(\":memory:\"); db.execute(\"CREATE TABLE expenses (category TEXT, amount INTEGER)\"); db.executemany(\"INSERT INTO expenses VALUES (?, ?)\", [(\"Food\", 120), (\"Food\", 20), (\"Travel\", 30)]); assert category_total(db, \"Food\") == 140; assert category_total(db, \"Other\") == 0; db.close()"
            }
          ],
          "solution": "def category_total(db, category):\n    row = db.execute(\"SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE category = ?\", (category,)).fetchone()\n    return row[0]"
        }
      },
      {
        "title": "Decorators and callable composition",
        "body": [
          "A decorator receives a function or another callable and normally returns a callable. Applying @decorate to a function is equivalent to passing the function to decorate and binding the returned value to the same name.",
          "A wrapper often accepts *args and **kwargs and passes them to the wrapped function. It should usually return the original result and allow expected exceptions to propagate. functools.wraps copies metadata such as the function name and docstring.",
          "Use decorators when the same cross-cutting behavior applies to multiple functions, such as timing, caching, or simple instrumentation. Keep state and failure behavior clear. A decorator that catches every exception or silently changes results can make debugging harder."
        ],
        "practice": [
          "Decorate two calculation functions to log the called function name and preserve their return values.",
          "Change the wrapper to log on both success and failure while letting the original exception propagate.",
          "Create a decorator factory that accepts a label and uses it when wrapping a function."
        ],
        "code": "from functools import wraps\n\ndef announce(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(\"calling\", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@announce\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))",
        "input": "",
        "group": "Advanced Python",
        "level": "Advanced",
        "summary": "Add behavior around functions while preserving what callers expect.",
        "quiz": [
          "Why use functools.wraps in a wrapper?",
          [
            "It automatically prevents every error",
            "It skips running the original function",
            "It preserves metadata for the wrapped function"
          ],
          2,
          "wraps preserves metadata for inspection and debugging."
        ],
        "expected": "calling add\n5",
        "challenge": {
          "title": "Preserve wrapper behavior",
          "prompt": "Write a decorator called counted that wraps a function, preserves its metadata and results, and exposes wrapper.calls for the number of invocations.",
          "starter": "from functools import wraps\n\ndef counted(fn):\n    pass",
          "hint": "Initialise wrapper.calls before returning it. Increment it within the wrapper and return the original result.",
          "cases": [
            {
              "label": "Forwarding and metadata",
              "responses": [],
              "expected": null,
              "assertions": "@counted\ndef plus(a, b=1):\n    return a + b\nassert plus(2) == 3\nassert plus(4, b=5) == 9\nassert plus.calls == 2\nassert plus.__name__ == \"plus\""
            }
          ],
          "solution": "from functools import wraps\n\ndef counted(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return fn(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper"
        }
      },
      {
        "title": "Concurrency and async fundamentals",
        "body": [
          "Concurrency is about handling multiple tasks over overlapping time. Async code yields control at await, allowing other tasks to make progress. This is useful for I/O-bound workloads with compatible async libraries. Synchronous blocking code still blocks the thread running the event loop.",
          "asyncio.gather schedules multiple awaitables and returns results in input order by default. TaskGroup provides structured lifetimes for related tasks. Use explicit timeouts and define how to handle a failed operation or cancellation. Do not assume output order reflects start order.",
          "Threads can help overlap blocking I/O. Separate processes are an option for CPU-intensive work when the cost of process startup and data transfer is justified. Measure before introducing concurrency. In this browser lesson, use a short event-loop example with no live network calls."
        ],
        "practice": [
          "Run two simulated I/O tasks with different delays and compare completion order with result order.",
          "Set a timeout on one async task and handle its TimeoutError.",
          "Choose a concurrency strategy for resizing CPU-heavy images versus waiting on many HTTP reads and explain your reasoning."
        ],
        "code": "import asyncio\n\nasync def fetch_label(label):\n    await asyncio.sleep(0.01)\n    return label.upper()\n\nasync def main():\n    names = await asyncio.gather(fetch_label(\"food\"), fetch_label(\"travel\"))\n    print(names)\n\nawait main()",
        "input": "",
        "group": "Advanced Python",
        "level": "Advanced",
        "summary": "Match the concurrency model to the work and manage cancellation.",
        "quiz": [
          "Which operation lets an asyncio task give other tasks a chance to run?",
          [
            "Awaiting an asynchronous operation",
            "Calling time.sleep() inside the event loop",
            "Adding a second regular for loop"
          ],
          0,
          "An await on a pending async operation lets the event loop advance other work."
        ],
        "expected": "['FOOD', 'TRAVEL']"
      },
      {
        "title": "Profiling, caching, and scalability",
        "body": [
          "Start with a reproducible measurement on representative data. timeit is useful for small snippets. cProfile helps locate cumulative cost in a larger run. Compare before and after in the same environment. Prefer clear code when a change does not improve the workload you care about.",
          "First look for repeated work and unsuitable data structures. One expensive operation in an outer loop can dominate performance. For example, counting in one pass is usually clearer than calling list.count for each distinct value.",
          "functools.lru_cache can reuse results for a function with hashable arguments. Prefer pure computations. Decide when results expire or need invalidation, and limit memory use with a bounded maxsize. A stale cache for files or services can produce wrong results even when it is fast."
        ],
        "practice": [
          "Compare repeated list.count operations with Counter using a reproducible timeit setup.",
          "Cache a small pure function and observe hits, misses, and cache size across several calls.",
          "Draw the lifetime of a cached report based on a changing file. Identify how you would invalidate it."
        ],
        "code": "from functools import lru_cache\n\n@lru_cache(maxsize=8)\ndef square(n):\n    return n * n\n\nprint(square(7), square(7))\nprint(square.cache_info().hits)",
        "input": "",
        "group": "Advanced Python",
        "level": "Advanced",
        "summary": "Measure before optimizing and make cache behavior explicit.",
        "quiz": [
          "When is caching most straightforward?",
          [
            "When every input is unique",
            "For a pure function with repeat inputs",
            "When the result depends on a file that changes often"
          ],
          1,
          "A pure function gives the same result for the same inputs, and repeats create cache hits."
        ],
        "expected": "49 49\n1"
      },
      {
        "title": "Packaging and project structure",
        "body": [
          "Separate reusable code from the application entry point and keep tests in a predictable location. A pyproject.toml can declare the project name, Python versions, dependencies, build backend, and tooling configuration. Define what another developer needs to install and run your project from a clean checkout.",
          "An import package and an installable distribution are related but have different names and roles. A package contains importable modules, while a distribution is what a packaging tool installs. A common layout puts importable code under src/ and tests outside it.",
          "Keep secrets and local machine paths out of configuration checked into Git. Document required environment variables, validate them at startup, and supply safe examples. Run installation and tests in a clean virtual environment before asking someone else to verify your README."
        ],
        "practice": [
          "Draw a src layout for the expense tracker covering storage, CLI, and calculation modules.",
          "Draft project metadata including a supported Python version and an entry point, then validate the TOML.",
          "Give another learner a clean copy and ask them to run the README commands. Record any missing step."
        ],
        "code": "import tomllib\nmetadata = \"\"\"[project]\nname = \"expense-tracker\"\nversion = \"0.1.0\"\nrequires-python = \">=3.11\"\n\"\"\"\nproject = tomllib.loads(metadata)[\"project\"]\nprint(project[\"name\"], project[\"version\"])",
        "input": "",
        "group": "Advanced Python",
        "level": "Advanced",
        "summary": "Turn scripts into a reproducible project with explicit metadata.",
        "quiz": [
          "Where does modern Python project metadata typically live?",
          [
            "A .gitignore file",
            "A module's __pycache__ folder",
            "pyproject.toml"
          ],
          2,
          "pyproject.toml declares metadata and may also hold build or tool configuration."
        ],
        "expected": "expense-tracker 0.1.0"
      },
      {
        "title": "Production capstone: a tested expenses application",
        "body": [
          "Start from the beginner expense tracker and decide a narrow scope. Support adding and listing expenses, totals by month or category, and CSV export. Define the record fields and accepted amount and date formats before building the interface.",
          "Separate the flow into the domain model, storage, and user interface. Store integer minor units and use parameterized SQLite queries. Use explicit command-line subcommands. Decide how you will handle invalid input, failed storage writes, and duplicate imports.",
          "Prove the project works with quick unit tests and at least one integration test using a temporary database. Test a normal run, an empty store, malformed input, and a reopened database. Document setup and examples. Have someone run it from a clean checkout and review their feedback."
        ],
        "practice": [
          "Milestone 1. Create an expense model and test amount and date validation with normal and boundary inputs.",
          "Milestone 2. Implement SQLite storage, add/list/total commands, and tests covering a reopened database and an empty database.",
          "Milestone 3. Add CSV export, document the setup and sample commands, and run a clean-checkout demonstration for review."
        ],
        "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Expense:\n    category: str\n    paise: int\n\ndef totals_by_category(expenses):\n    result = {}\n    for item in expenses:\n        result[item.category] = result.get(item.category, 0) + item.paise\n    return result\n\nsample = [Expense(\"Food\", 12000), Expense(\"Travel\", 3000), Expense(\"Food\", 2000)]\nassert totals_by_category(sample) == {\"Food\": 14000, \"Travel\": 3000}\nprint(\"Domain check passed\")",
        "input": "",
        "group": "Advanced Python",
        "level": "Advanced",
        "summary": "Combine design, storage, a command-line interface, and automated tests in one handoff.",
        "quiz": [
          "Which check best verifies persistence?",
          [
            "Close and reopen a temporary database and compare saved records",
            "Check only that the add command printed OK",
            "Mock every storage operation and skip database tests"
          ],
          0,
          "Reopening a temporary database exercises actual storage and retrieval."
        ],
        "expected": "Domain check passed",
        "challenge": {
          "title": "Check your domain calculation",
          "prompt": "Write totals_by_category(expenses) for a list of (category, paise) tuples. Return a dictionary of category totals.",
          "starter": "def totals_by_category(expenses):\n    pass",
          "hint": "For each tuple, add paise to the amount already stored for its category.",
          "cases": [
            {
              "label": "Two categories and a repeat",
              "responses": [],
              "expected": null,
              "assertions": "assert totals_by_category([(\"Food\", 12000), (\"Travel\", 3000), (\"Food\", 2000)]) == {\"Food\": 14000, \"Travel\": 3000}"
            },
            {
              "label": "Empty data",
              "responses": [],
              "expected": null,
              "assertions": "assert totals_by_category([]) == {}"
            }
          ],
          "solution": "def totals_by_category(expenses):\n    totals = {}\n    for category, paise in expenses:\n        totals[category] = totals.get(category, 0) + paise\n    return totals"
        }
      }
    ]
  },
  "git": {
    "title": "Git Course",
    "label": "Git & GitHub",
    "icon": "git",
    "description": "Learn to clone repositories, review and commit changes, push your work, and collaborate through pull requests.",
    "lessons": [
      {
        "title": "Repositories, cloning, and commit identity",
        "summary": "Set up a local copy and learn where your work lives.",
        "body": [
          "Git records the history of files in a repository. GitHub hosts a remote repository and provides collaboration tools such as pull requests. Your working tree is the editable directory on your computer. The .git directory contains metadata and history. A clone creates a local repository, checks out the default branch, and normally calls the remote origin.",
          "Open a terminal in the parent folder where you want a local copy. Copy the repository URL from your assigned GitHub repository. Replace REPO_URL and REPO_FOLDER before running the example. For a private repo, accept the invitation, sign in through your Git client, and check that the account has the necessary permissions.",
          "A commit has an author name and email. Configure these in the repository with git config --local so your training settings apply only here. The email can be a verified address associated with your account or a GitHub-provided noreply address. This commit identity is separate from the credentials Git uses to authenticate a push."
        ],
        "code": "git --version\ngit clone REPO_URL\ncd REPO_FOLDER\ngit remote -v\ngit status\ngit config --local user.name \"Your Name\"\ngit config --local user.email \"your-verified-address@example.com\"",
        "practice": [
          "Clone the assigned repository and check what git status reports before editing anything.",
          "Run git remote -v and identify the URL for origin. Describe where the working copy lives.",
          "Run git config --local --get user.email and check that the value matches the address you meant to configure."
        ],
        "quiz": [
          "What does git clone create?",
          [
            "A local repository and working copy",
            "A new pull request",
            "A new GitHub account"
          ],
          0,
          "Cloning brings the repository and its history to your computer."
        ],
        "group": "Git fundamentals"
      },
      {
        "title": "Changes, staging, and commits",
        "summary": "Review exactly what will go into a snapshot.",
        "body": [
          "Git tracks three useful states when you prepare a commit. The working tree contains your latest edits. The staging area, also called the index, holds the version you intend to commit. HEAD points to the currently checked-out commit. git status summarizes differences between those states.",
          "git diff shows unstaged edits to tracked files. A brand-new file will show as untracked in git status but will usually appear in a diff after you stage it. git diff --staged shows what is staged against the current commit. If you change a file after staging it, stage again when you are ready to include the new edits.",
          "A commit records what was staged with a message. Use a short message that explains the work. To unstage a file without discarding its edits, use git restore --staged PATH before the commit. Press q to leave Git’s pager when it opens."
        ],
        "code": "git switch -c learning/practice\nmkdir YYYY-MM-DD\n# Save your Python files in the dated folder.\ngit status\ngit add -- YYYY-MM-DD/\ngit diff --staged\ngit commit -m \"Add Python practice scripts\"\ngit log --oneline -3",
        "practice": [
          "Create a dated folder and add one Python script. Compare git status before and after staging.",
          "Edit the script again after staging. Compare git diff with git diff --staged, then decide which version to commit.",
          "Write a commit message that describes what the script does and find it again in the log."
        ],
        "quiz": [
          "What does git diff --staged show?",
          [
            "Changes on GitHub since yesterday",
            "The staged changes relative to HEAD",
            "Every untracked file"
          ],
          1,
          "The staged diff shows the patch Git is currently prepared to commit."
        ],
        "group": "Git fundamentals"
      },
      {
        "title": "Branches, remotes, and pushing",
        "summary": "Keep practice work on your own branch and publish it to GitHub.",
        "body": [
          "A branch is a movable name for a line of commits. When you commit, the current branch advances to the new commit. Use git branch --show-current before making or pushing changes. A separate practice branch lets you publish your work while keeping it separate from the default branch.",
          "git push uploads your commits and updates the branch on the remote. The first push can use -u to record an upstream so future pushes know where to go. A push sends commits. Save your files, stage them, and commit first. Even after a successful push, confirm the expected branch and files are visible on GitHub.",
          "A non-fast-forward rejection means the destination has commits your local branch cannot move past directly. Check the branch name and use git fetch origin to inspect what changed. If you share a branch or are unsure how to reconcile it, coordinate with its owner before changing remote history."
        ],
        "code": "git branch --show-current\ngit status\ngit push -u origin learning/practice\n# After your next commit on the same branch:\ngit push\ngit branch -vv",
        "practice": [
          "Identify your current branch and its upstream. Explain why the first push uses -u.",
          "Check the branch selector on GitHub and open the dated folder you pushed.",
          "Make and commit a small follow-up edit and verify that a plain git push updates the same branch."
        ],
        "quiz": [
          "Which action uploads your local commits?",
          [
            "git add",
            "git commit",
            "git push"
          ],
          2,
          "A commit records history locally. A push sends commits to the remote."
        ],
        "group": "Git fundamentals"
      },
      {
        "title": "Pull requests and code review",
        "summary": "Ask for feedback and understand how a change reaches the default branch.",
        "body": [
          "A pull request proposes changes from a head or compare branch into a base branch. In onboarding, choose your practice branch as the head and the repository’s default branch as the base. Review the changed files before opening the PR so the reviewer sees only the intended work.",
          "Give the PR a clear title and describe what changed, how you checked it, and any known issue. When a reviewer asks for changes, edit the same branch, commit, and push. GitHub updates the existing PR. Use review threads to discuss individual lines and mention how you addressed each point.",
          "Approval and merging are separate actions. A reviewer records a decision. A merge integrates the head changes into the base. Repositories with enforced branch rules can require a review before merge. Follow your team’s review agreement even when the repository allows a direct push or merge."
        ],
        "code": "git branch --show-current\ngit status\ngit log --oneline -3\n# Open the pull request on GitHub.\n# After addressing feedback on the same branch:\ngit add -- YYYY-MM-DD/\ngit commit -m \"Address review feedback\"\ngit push",
        "practice": [
          "Draft a PR title and description with two examples you tested.",
          "Identify the correct base and compare branch. Inspect Files changed before requesting review.",
          "Describe what happens to an open PR when you push a new commit to its compare branch."
        ],
        "quiz": [
          "Which branch is the usual base for your training PR?",
          [
            "The default branch",
            "The practice branch",
            "An untracked folder"
          ],
          0,
          "The base is where the reviewed changes will land."
        ],
        "group": "Work with your team"
      },
      {
        "title": "Syncing, troubleshooting, and daily submissions",
        "summary": "Start new work from the latest shared state and recover from common mistakes.",
        "body": [
          "git fetch downloads remote updates without changing the checked-out files. git pull --ff-only updates your current branch only when it can advance directly. Start new work from the correct, updated default branch. If Git reports local changes or a divergent history, read git status and identify what you need to preserve before continuing.",
          "The typical training routine is to make a YYYY-MM-DD folder, save and run the scripts, stage only the intended folder, inspect the staged diff, commit, and push. Verify the branch and new commit on GitHub. Keep generated files and credentials out of the commit. A .gitignore rule takes effect for matching untracked files.",
          "A merge conflict means Git needs a person to decide how competing changes should combine. If you encounter one, read git status, compare the conflicting versions in the marked file, and ask your mentor when the intended result is unclear. On shared branches, prefer an agreed follow-up commit to rewriting a published commit."
        ],
        "code": "git status\ngit switch main\ngit pull --ff-only\ngit switch -c learning/next-topic\n# Save and test today’s work before staging.\ngit add -- YYYY-MM-DD/\ngit diff --staged\ngit commit -m \"Practise functions and return values\"\ngit push -u origin learning/next-topic",
        "practice": [
          "Explain the difference between fetch and pull. Identify the branch git pull --ff-only would update in the example.",
          "Read a git status output and classify each file as untracked, unstaged, or staged.",
          "Rehearse a full daily submission on your own branch. Verify the folder, branch, and commit message on GitHub."
        ],
        "quiz": [
          "What does git pull --ff-only do when local and remote history have diverged?",
          [
            "Silently overwrites local commits",
            "Stops and asks you to address the divergence",
            "Deletes the remote branch"
          ],
          1,
          "Fast-forward-only mode refuses a pull that requires creating a merge commit."
        ],
        "group": "Work with your team"
      }
    ]
  }
};
