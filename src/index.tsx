import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Google Translate wraps text nodes in <font> tags. If React later removes or inserts
// next to a node Google moved, the browser throws; ignore those mismatched calls.
const origRemoveChild = Node.prototype.removeChild;
Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
  if (child.parentNode !== this) return child;
  return origRemoveChild.call(this, child) as T;
};
const origInsertBefore = Node.prototype.insertBefore;
Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
  if (ref && ref.parentNode !== this) return node;
  return origInsertBefore.call(this, node, ref) as T;
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<React.StrictMode><App /></React.StrictMode>);
