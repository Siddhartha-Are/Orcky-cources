"use strict";

const accountSession = (() => {
  const config = window.ORCKY_CONFIG;
  const api = config && window.supabase?.createClient(config.url, config.key);
  let profile = null;

  async function load() {
    const { data, error } = await api.rpc("orcky_account");
    if (error) throw new Error("Could not load your account. Try again.");
    profile = data;
    return profile;
  }

  return {
    configured: Boolean(api),
    get profile() { return profile; },
    async restore() {
      if (!api) return null;
      const { data, error } = await api.auth.getSession();
      if (error) throw new Error("Could not restore your session. Sign in again.");
      return data.session ? load() : null;
    },
    async signIn(email, password) {
      const { error } = await api.auth.signInWithPassword({ email, password });
      if (error) throw new Error("Could not sign in. Check your credentials or contact your course admin.");
      const account = await load();
      if (!account) {
        await api.auth.signOut({ scope: "local" });
        throw new Error("Your account has not been enrolled. Contact your course admin.");
      }
      return account;
    },
    async signOut() {
      const { error } = await api.auth.signOut({ scope: "local" });
      if (error) throw new Error("Could not sign out. Try again.");
      profile = null;
    },
    async setCompleted(course, index, complete) {
      const { error } = await api.rpc("orcky_set_completion", {
        p_course: course, p_lesson: index, p_complete: complete
      });
      if (error) throw new Error("Progress was not saved. Check your connection or sign in again.");
    },
    async loadReport() {
      const { data, error } = await api.rpc("orcky_progress_report");
      if (error || !data) throw new Error("The progress report is unavailable. Check your admin access and try again.");
      return data;
    }
  };
})();
