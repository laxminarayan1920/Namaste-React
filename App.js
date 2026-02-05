// const heading = React.createElement("h1", {id: "heading"}, "Hello World from React!");
// // console.log(heading);

// const para = React.createElement(
  //   "p",
  //   {id: "paragraph"},
  //   "My name is Laxminarayan Tripathi, i'm from banda but currently staying in kanpur."
  // );
  // // console.log(para);
  
  // const container = React.createElement("div", {}, heading, para);
  
  // const root = ReactDOM.createRoot(document.getElementById("root"));
  
  // root.render(container);

// =======================================================================================

  /**
   * <div id="parent">
   *     <div id="child1">
   *         <h1>I'm an h1 tag</h1>
   *         <h2>I'm an h2 tag</h2>
   *     </div>
   *     <div id="child2">
   *         <h1>I'm an h1 tag</h1>
   *         <h2>I'm an h2 tag</h2>
   *     </div>
   * </div> 
   * 
   * 
   * React Element(object) ==> HTML(Browser Understands)      
   */
  
const parent = React.createElement("div", {id: "parent"}, [
  React.createElement("div", {id: "child1"}, [
    React.createElement("h1", {}, "Hello, I'm first h1 tag"),
    React.createElement("h2", {}, "Hello, I'm first h2 tag")
  ]),
  React.createElement("div", {id: "child1"}, [
    React.createElement("h1", {}, "Hello, I'm second h1 tag"),
    React.createElement("h2", {}, "Hello, I'm an second tag")
  ])
]);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);