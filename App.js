import React from "react";
import ReactDOM from "react-dom/client";    

const parent = React.createElement("div", {key: "parent"},
    [React.createElement("div", {key: "child"},
       [ React.createElement("h1", {key: "h2"}, "I am h11 tag"),
        React.createElement("h2", {key:'h1'}, "I am h2 tag"),]),
        React.createElement("div", {key: "child1"},
       [ React.createElement("h1", {key: "h21"}, "I am h1 tag"),
        React.createElement("h2", {key:'h11'}, "I am h2 tag"),])
    ]);
    const heading = React.createElement("h1", {key: "heading"}, "Hello from React!");
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);

        