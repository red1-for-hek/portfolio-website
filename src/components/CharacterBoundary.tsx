import { Component, type ErrorInfo, type ReactNode } from "react";

// The portfolio must remain usable if WebGL or the optional 3D chunk fails.
export default class CharacterBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unable to load the 3D character", error, info);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
