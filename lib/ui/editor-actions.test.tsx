import assert from "node:assert/strict";
import { it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ContactForm } from "../../components/contacts/contact-form";
import { PropertyForm } from "../../components/properties/property-form";
import { AgentProfileForm } from "../../components/settings/agent-profile-form";
import { BrokerageProfileForm } from "../../components/settings/brokerage-profile-form";
import { emptyContactInput } from "../types/contact";
import { emptyPropertyInput } from "../types/property";
import { emptyAgentProfileInput, emptyBrokerageProfileInput } from "../types/brokerage-settings";

const handlers = {
  onSubmit: () => {},
  onCancel: () => {},
  onChange: () => {},
  error: null,
  isSubmitting: false,
};
const contact = { ...emptyContactInput(), first_name: "Pat", last_name: "Test" };

function checkRows(html: string, disabled: boolean) {
  const saves = html.match(/<button[^>]*type="submit"[^>]*>/g) ?? [];
  assert.equal(saves.length, 2);
  assert.equal(html.match(/>Cancel<\/button>/g)?.length, 2);
  assert.ok(html.indexOf(saves[0]) < html.indexOf("<input"));
  assert.ok(html.lastIndexOf(saves[1]) > html.lastIndexOf("<input"));
  for (const button of saves) assert.equal(/\sdisabled=""/.test(button), disabled);
}

it("renders matching controls before and after editable fields", () => {
  checkRows(renderToStaticMarkup(<ContactForm {...handlers} mode="edit" value={contact} />), false);
  checkRows(renderToStaticMarkup(<PropertyForm {...handlers} mode="edit" value={emptyPropertyInput()} />), true);
  checkRows(renderToStaticMarkup(<AgentProfileForm {...handlers} isSubmitting value={emptyAgentProfileInput()} />), true);
  checkRows(renderToStaticMarkup(<BrokerageProfileForm {...handlers} isSubmitting value={emptyBrokerageProfileInput()} />), true);
});

it("disables both submit buttons during save and on invalid input", () => {
  checkRows(renderToStaticMarkup(<ContactForm {...handlers} isSubmitting mode="edit" value={contact} />), true);
  checkRows(renderToStaticMarkup(<ContactForm {...handlers} mode="edit" value={emptyContactInput()} />), true);
});

it("keeps read-only and embedded forms free of edit controls", () => {
  for (const html of [
    renderToStaticMarkup(<ContactForm {...handlers} mode="view" value={contact} />),
    renderToStaticMarkup(<PropertyForm {...handlers} mode="create" showActions={false} value={emptyPropertyInput()} />),
    renderToStaticMarkup(<BrokerageProfileForm {...handlers} readOnly value={emptyBrokerageProfileInput()} />),
  ]) assert.doesNotMatch(html, /type="submit"|>Cancel<\/button>/);
});
