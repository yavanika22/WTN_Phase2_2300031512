import { Component } from "react";

class LifecycleClass extends Component {
  state = { count: 0 };

  componentDidMount() { console.log("Class: mounted"); }
  componentDidUpdate() { console.log("Class: updated"); }
  componentWillUnmount() { console.log("Class: unmounted"); }

  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        Class count: {this.state.count}
      </button>
    );
  }
}

export default LifecycleClass;