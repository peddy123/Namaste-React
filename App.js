
const parent = React.createElement("div", {id: "parent"},
    [React.createElement("div", {id: "child"},
       [ React.createElement("h1", {id: "h2"}, "I am h1 tag"),
        React.createElement("h2", {id:'h1'}, "I am h2 tag"),]),
        React.createElement("div", {id: "child1"},
       [ React.createElement("h1", {id: "h21"}, "I am h1 tag"),
        React.createElement("h2", {id:'h11'}, "I am h2 tag"),])
    ]);
    const heading = React.createElement("h1", {id: "heading"}, "Hello from React!");
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);

        