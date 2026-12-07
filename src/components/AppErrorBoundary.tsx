import { Component, type ReactNode } from "react";

export default class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="mx-auto max-w-xl px-5 py-20 text-[#0d2346]">
        <p>Arundathi Institute of Medical Sciences &amp; Hospital</p>
        <h1 className="mt-3 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3">Try reloading the page, or go back to the AIMS homepage.</p>
        <div className="mt-5 flex flex-wrap gap-5">
          <button type="button" className="underline" onClick={() => window.location.reload()}>
            Reload page
          </button>
          <a href="/" className="underline">AIMS homepage</a>
          <a href="/contact/" className="underline">Contact AIMS</a>
        </div>
      </main>
    );
  }
}
