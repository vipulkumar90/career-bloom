import { Component, type ReactNode } from 'react'

/** A crash, or a screen file that fails to load, shows a reload button instead of a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="narrow" role="alert">
        <h1>うまく開けなかったみたい</h1>
        <p>終わったゲームの結果は保存されているよ。もう一度開いてみてね。</p>
        <button type="button" onClick={() => location.reload()}>
          もう一度開く
        </button>
      </main>
    )
  }
}
