import defineFunction, { ordargument } from "../defineFunction";
import { assertNodeType } from "../parseNode";

import * as mml from "../buildMathML";

// MathML Intent annotation.
//
// `\intent{<intent-expression>}{body}` sets the `intent` attribute on the body's MathML element;
// `\arg{<name>}{body}` sets the `arg` attribute. Both attributes are defined by MathML 4 Core
// (the "intent" annotation), so unlike \class/\style they need no `trust` and are allowed in
// strict mode.
//
// The official LaTeX names (\MathMLintent, \MathMLarg) and their short forms (\MMLintent, \MMLarg)
// are accepted as aliases — see latex3/latex2e#1836.
//
// Example:
//   \intent{additive-inverse($_1)}{-\arg{_1}{n}}
//   => <mrow intent="additive-inverse($_1)"><mo>−</mo><mi arg="_1">n</mi></mrow>

const handler = (attr) => ({ parser }, args) => {
  const value = assertNodeType(args[0], "raw").string;
  return {
    type: "intent",
    mode: parser.mode,
    attr,
    value,
    body: ordargument(args[1])
  };
};

const mathmlBuilder = (group, style) => {
  const element = mml.buildExpressionRow(group.body, style);
  element.setAttribute(group.attr, group.value);
  return element;
};

defineFunction({
  type: "intent",
  names: ["\\intent", "\\MathMLintent", "\\MMLintent"],
  props: {
    numArgs: 2,
    argTypes: ["raw", "original"],
    allowedInText: true
  },
  handler: handler("intent"),
  mathmlBuilder
});

defineFunction({
  type: "intent",
  names: ["\\arg", "\\MathMLarg", "\\MMLarg"],
  props: {
    numArgs: 2,
    argTypes: ["raw", "original"],
    allowedInText: true
  },
  handler: handler("arg"),
  mathmlBuilder
});
