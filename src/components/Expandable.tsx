import { useState } from "react";

function ExpandableText() {
  const [expanded, setExpanded] = useState(false);

  const text =
    "React is a JavaScript library for building user interfaces. It allows developers to create reusable components and manage UI efficiently.";

  return (
    <div>
      <p>
        {expanded ? text : text.substring(0, 50) + "..."}
      </p>

      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show Less" : "Read More"}
      </button>
    </div>
  );
}

export default ExpandableText;
