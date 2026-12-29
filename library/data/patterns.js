window.DESIGN_LOCAL_PATTERNS = {
 "meta": {
  "count": 52,
  "families": 8,
  "tags": 59,
  "states": 260
 },
 "patterns": [
  {
   "id": "button-matrix",
   "number": "01",
   "name": "Button matrix",
   "family": "actions",
   "familyLabel": "Actions",
   "category": "actions",
   "tags": [
    "core",
    "buttons"
   ],
   "desc": "Four button ranks, three sizes and the busy and disabled states — the full action vocabulary in one place.",
   "when": "Use the primary rank once per region for the action you want taken; secondary and ghost sit beside it for everything else.",
   "a11y": "Real button elements, a 44px default target, visible focus ring, aria-busy on working actions and disabled on unavailable ones.",
   "source": "Local system primitive in components.css, aligned with the HeroUI button anatomy in research/heroui.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Active",
    "Disabled",
    "Busy"
   ],
   "related": [
    "icon-buttons",
    "busy-button",
    "link-arrows"
   ],
   "code": "<div class=\"lib-row lib-row--center\">\n  <button class=\"btn btn--primary\" type=\"button\">Start building <span aria-hidden=\"true\">→</span></button>\n  <button class=\"btn btn--secondary\" type=\"button\">View docs</button>\n  <button class=\"btn btn--ghost\" type=\"button\">Skip tour</button>\n</div>\n<div class=\"lib-row lib-row--center\">\n  <button class=\"btn btn--highlight btn--sm\" type=\"button\">Copy prompt</button>\n  <button class=\"btn btn--primary btn--sm\" type=\"button\" aria-busy=\"true\">Running</button>\n  <button class=\"btn btn--sm\" type=\"button\" disabled>Disabled</button>\n</div>\n<p class=\"lib-note\">Primary · secondary · ghost · highlight</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-row lib-row--center\">\n    <button class=\"btn btn--primary\" type=\"button\" tabindex=\"-1\">Start building <span aria-hidden=\"true\">→</span></button>\n    <button class=\"btn btn--secondary\" type=\"button\" tabindex=\"-1\">View docs</button>\n    <button class=\"btn btn--ghost\" type=\"button\" tabindex=\"-1\">Skip tour</button>\n  </div>\n  <div class=\"lib-row lib-row--center\">\n    <button class=\"btn btn--highlight btn--sm\" type=\"button\" tabindex=\"-1\">Copy prompt</button>\n    <button class=\"btn btn--primary btn--sm\" type=\"button\" tabindex=\"-1\" aria-busy=\"true\">Running</button>\n    <button class=\"btn btn--sm\" type=\"button\" tabindex=\"-1\" disabled>Disabled</button>\n  </div>\n  <p class=\"lib-note\">Primary · secondary · ghost · highlight</p>\n</div>"
  },
  {
   "id": "icon-buttons",
   "number": "02",
   "name": "Icon buttons",
   "family": "actions",
   "familyLabel": "Actions",
   "category": "actions",
   "tags": [
    "core",
    "buttons",
    "icons"
   ],
   "desc": "Square icon-only controls with a pressed state, for toolbars, theme switches and composer tools.",
   "when": "Use when the icon is universally understood or a tooltip and accessible label can carry the meaning; never for the one primary action.",
   "a11y": "Each control carries aria-label and title; toggles expose aria-pressed; the 44px size is the default on page chrome.",
   "source": "Local primitive in components.css; icon-button sizing compared across HeroUI and Kokonut UI Pro (research/kokonut-ui-pro.md).",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Pressed",
    "Disabled"
   ],
   "related": [
    "button-matrix",
    "toggle-chips",
    "prompt-composer"
   ],
   "code": "<div class=\"lib-row lib-row--center\">\n  <button class=\"icon-btn icon-btn--lg\" type=\"button\" aria-label=\"Attach file\" title=\"Attach file\">＋</button>\n  <button class=\"icon-btn icon-btn--lg\" type=\"button\" aria-label=\"Toggle bold\" aria-pressed=\"true\" title=\"Bold\">B</button>\n  <button class=\"icon-btn icon-btn--lg\" type=\"button\" aria-label=\"Open in side panel\" title=\"Open panel\">⤢</button>\n  <button class=\"icon-btn icon-btn--lg\" type=\"button\" aria-label=\"More actions\" title=\"More actions\">⋯</button>\n</div>\n<p class=\"lib-note\">One pressed · three idle · every control labelled</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-row lib-row--center\">\n    <button class=\"icon-btn icon-btn--lg\" type=\"button\" tabindex=\"-1\" aria-label=\"Attach file\" title=\"Attach file\">＋</button>\n    <button class=\"icon-btn icon-btn--lg\" type=\"button\" tabindex=\"-1\" aria-label=\"Toggle bold\" aria-pressed=\"true\" title=\"Bold\">B</button>\n    <button class=\"icon-btn icon-btn--lg\" type=\"button\" tabindex=\"-1\" aria-label=\"Open in side panel\" title=\"Open panel\">⤢</button>\n    <button class=\"icon-btn icon-btn--lg\" type=\"button\" tabindex=\"-1\" aria-label=\"More actions\" title=\"More actions\">⋯</button>\n  </div>\n  <p class=\"lib-note\">One pressed · three idle · every control labelled</p>\n</div>"
  },
  {
   "id": "toggle-chips",
   "number": "03",
   "name": "Toggle chips",
   "family": "actions",
   "familyLabel": "Actions",
   "category": "actions",
   "tags": [
    "buttons",
    "toggle",
    "filters"
   ],
   "desc": "Compact pressable chips that flip an option on or off without opening a menu.",
   "when": "Use for multi-select filters, quick prompts and composer modes where every option is worth showing at once.",
   "a11y": "Use aria-pressed on each toggle and never rely on fill colour alone — the pressed chip gains a border, a tint and heavier text.",
   "source": "Local chip primitive extended with aria-pressed in patterns.css; prompt-chip pattern observed in HeroUI Pro (research/heroui.md).",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Pressed",
    "Disabled"
   ],
   "related": [
    "icon-buttons",
    "suggestion-chips",
    "field-stack"
   ],
   "code": "<div class=\"lib-row lib-row--center\">\n  <button class=\"chip chip--lg\" type=\"button\" aria-pressed=\"true\">Motion</button>\n  <button class=\"chip chip--lg\" type=\"button\" aria-pressed=\"false\">Tokens</button>\n  <button class=\"chip chip--lg\" type=\"button\" aria-pressed=\"false\">Agent</button>\n</div>\n<p class=\"lib-note\">Pressed state carries border and tint, not colour alone</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-row lib-row--center\">\n    <button class=\"chip chip--lg\" type=\"button\" tabindex=\"-1\" aria-pressed=\"true\">Motion</button>\n    <button class=\"chip chip--lg\" type=\"button\" tabindex=\"-1\" aria-pressed=\"false\">Tokens</button>\n    <button class=\"chip chip--lg\" type=\"button\" tabindex=\"-1\" aria-pressed=\"false\">Agent</button>\n  </div>\n  <p class=\"lib-note\">Pressed state carries border and tint, not colour alone</p>\n</div>"
  },
  {
   "id": "link-arrows",
   "number": "04",
   "name": "Arrow links",
   "family": "actions",
   "familyLabel": "Actions",
   "category": "actions",
   "tags": [
    "core",
    "links",
    "editorial"
   ],
   "desc": "The inline text link and the arrow link that closes cards, list rows and callouts.",
   "when": "Use one arrow link for the single onward step in a card or section; inline links belong inside running prose.",
   "a11y": "Links keep their href and an underline or arrow affordance; the arrow nudges 3px on hover without moving layout.",
   "source": "Local primitive in components.css; arrow motion follows the interaction guidance in research/motion.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Visited",
    "Active"
   ],
   "related": [
    "button-matrix",
    "breadcrumb-trail",
    "cta-panel"
   ],
   "code": "<p class=\"lib-copy\">Read the <a href=\"#\">landing blueprint</a> before picking a hero.</p>\n<div class=\"lib-row lib-row--center\">\n  <a class=\"link-arrow\" href=\"#\">Browse the library</a>\n  <a class=\"link-arrow\" href=\"#\">Read the audit</a>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <p class=\"lib-copy\">Read the <a href=\"#\">landing blueprint</a> before picking a hero.</p>\n  <div class=\"lib-row lib-row--center\">\n    <a class=\"link-arrow\" href=\"#\" tabindex=\"-1\">Browse the library</a>\n    <a class=\"link-arrow\" href=\"#\" tabindex=\"-1\">Read the audit</a>\n  </div>\n</div>"
  },
  {
   "id": "busy-button",
   "number": "05",
   "name": "Busy button",
   "family": "actions",
   "familyLabel": "Actions",
   "category": "actions",
   "tags": [
    "buttons",
    "loading",
    "feedback"
   ],
   "desc": "A button that reports its own work with a spinner, aria-busy and a verb that names the job.",
   "when": "Use for actions that take longer than a moment; swap the label to the present participle while work runs and keep the width stable.",
   "a11y": "aria-busy tells assistive tech the action is running, the button stays in place to avoid layout shift, and pointer events pause while busy.",
   "source": "State pattern derived from the busy guidance in references/accessibility-performance.md; affordance defined in components.css.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Busy",
    "Done",
    "Error"
   ],
   "related": [
    "button-matrix",
    "prompt-composer",
    "skeleton-loader"
   ],
   "code": "<div class=\"lib-row lib-row--center\">\n  <button class=\"btn btn--primary\" type=\"button\" aria-busy=\"true\">Publishing site</button>\n  <button class=\"btn btn--secondary\" type=\"button\" disabled>Queued</button>\n</div>\n<p class=\"lib-note\">Label becomes a verb in progress · layout stays put</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-row lib-row--center\">\n    <button class=\"btn btn--primary\" type=\"button\" tabindex=\"-1\" aria-busy=\"true\">Publishing site</button>\n    <button class=\"btn btn--secondary\" type=\"button\" tabindex=\"-1\" disabled>Queued</button>\n  </div>\n  <p class=\"lib-note\">Label becomes a verb in progress · layout stays put</p>\n</div>"
  },
  {
   "id": "field-stack",
   "number": "06",
   "name": "Field stack",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "core",
    "inputs",
    "forms"
   ],
   "desc": "Label, control and hint wired together so a field explains itself before anything goes wrong.",
   "when": "Use for every text entry; the hint carries format guidance and stays visible while the user types.",
   "a11y": "Wrap the control in its label for an implicit association, keep the hint in normal flow, and never use placeholder text as the only label.",
   "source": "Local form primitive in components.css; field anatomy checked against HeroUI and Kokonut UI Pro form examples.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Filled",
    "Disabled",
    "Invalid"
   ],
   "related": [
    "input-states",
    "textarea-field",
    "select-field"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"field\">\n    <span class=\"label\">Work email</span>\n    <input class=\"input\" type=\"email\" placeholder=\"you@studio.com\" autocomplete=\"off\">\n    <span class=\"hint\">Only used for workspace invites.</span>\n  </label>\n  <label class=\"field\">\n    <span class=\"label\">Workspace slug</span>\n    <input class=\"input\" type=\"text\" value=\"field-notes\" autocomplete=\"off\">\n    <span class=\"hint\">Lowercase letters and hyphens.</span>\n  </label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"field\">\n      <span class=\"label\">Work email</span>\n      <input class=\"input\" type=\"email\" placeholder=\"you@studio.com\" autocomplete=\"off\" tabindex=\"-1\">\n      <span class=\"hint\">Only used for workspace invites.</span>\n    </label>\n    <label class=\"field\">\n      <span class=\"label\">Workspace slug</span>\n      <input class=\"input\" type=\"text\" value=\"field-notes\" autocomplete=\"off\" tabindex=\"-1\">\n      <span class=\"hint\">Lowercase letters and hyphens.</span>\n    </label>\n  </div>\n</div>"
  },
  {
   "id": "input-states",
   "number": "07",
   "name": "Input states",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "inputs",
    "forms",
    "validation"
   ],
   "desc": "Invalid with a real error message, and disabled with a reason — the two states a text field is usually judged on.",
   "when": "Design the invalid state first: a red border is not enough without a message that says how to fix the value.",
   "a11y": "The invalid input sets aria-invalid and points at its error text; the message is words, never colour alone.",
   "source": "Local form primitive with data-invalid handling in components.css; error-message pattern from references/accessibility-performance.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Filled",
    "Invalid",
    "Disabled"
   ],
   "related": [
    "field-stack",
    "textarea-field",
    "notice-banner"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"field\" data-invalid=\"true\">\n    <span class=\"label\">Workspace slug</span>\n    <input class=\"input\" type=\"text\" value=\"Design Studio\" aria-invalid=\"true\" autocomplete=\"off\">\n    <span class=\"error\">Use lowercase letters, numbers and hyphens only.</span>\n  </label>\n  <label class=\"field\">\n    <span class=\"label\">Invoice reference</span>\n    <input class=\"input\" type=\"text\" value=\"DI-2026-014\" disabled>\n    <span class=\"hint\">Locked after the invoice is issued.</span>\n  </label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"field\" data-invalid=\"true\">\n      <span class=\"label\">Workspace slug</span>\n      <input class=\"input\" type=\"text\" value=\"Design Studio\" aria-invalid=\"true\" autocomplete=\"off\" tabindex=\"-1\">\n      <span class=\"error\">Use lowercase letters, numbers and hyphens only.</span>\n    </label>\n    <label class=\"field\">\n      <span class=\"label\">Invoice reference</span>\n      <input class=\"input\" type=\"text\" value=\"DI-2026-014\" disabled tabindex=\"-1\">\n      <span class=\"hint\">Locked after the invoice is issued.</span>\n    </label>\n  </div>\n</div>"
  },
  {
   "id": "select-field",
   "number": "08",
   "name": "Select field",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "core",
    "inputs",
    "forms"
   ],
   "desc": "A native select with a custom chevron, kept native for keyboard, mobile pickers and screen readers.",
   "when": "Use when options are short and mutually exclusive; reach for a searchable combobox only when the list is long.",
   "a11y": "A native select keeps platform keyboard behaviour and type-ahead; the label wraps the control and the hint explains the consequence.",
   "source": "Local form primitive in components.css; native-first select guidance from references/component-taxonomy.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Open",
    "Disabled",
    "Invalid"
   ],
   "related": [
    "field-stack",
    "input-states",
    "checkbox-row"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"field\">\n    <span class=\"label\">Starter density</span>\n    <select class=\"select\">\n      <option>Editorial field manual</option>\n      <option>Paper docs</option>\n      <option>Premium dark</option>\n    </select>\n    <span class=\"hint\">Controls which starter sections are generated.</span>\n  </label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"field\">\n      <span class=\"label\">Starter density</span>\n      <select class=\"select\" tabindex=\"-1\">\n        <option>Editorial field manual</option>\n        <option>Paper docs</option>\n        <option>Premium dark</option>\n      </select>\n      <span class=\"hint\">Controls which starter sections are generated.</span>\n    </label>\n  </div>\n</div>"
  },
  {
   "id": "textarea-field",
   "number": "09",
   "name": "Textarea field",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "inputs",
    "forms",
    "content"
   ],
   "desc": "A multi-line field with a hint and an honest character count.",
   "when": "Use for notes, messages and prompts where length matters; show the limit long before it is hit.",
   "a11y": "The label wraps the textarea; the counter is additional guidance and an invalid state pairs aria-invalid with a written message.",
   "source": "Local form primitive in components.css; counter placement follows the composer research in research/heroui.md.",
   "states": [
    "Default",
    "Focus-visible",
    "Filled",
    "Near limit",
    "Invalid",
    "Disabled"
   ],
   "related": [
    "field-stack",
    "prompt-composer",
    "input-states"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"field\">\n    <span class=\"label\">Release note</span>\n    <textarea class=\"textarea\" rows=\"3\" placeholder=\"What changed for the people using it?\"></textarea>\n    <span class=\"hint\">Plain language, one change per line · 0 / 280</span>\n  </label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"field\">\n      <span class=\"label\">Release note</span>\n      <textarea class=\"textarea\" rows=\"3\" placeholder=\"What changed for the people using it?\" tabindex=\"-1\"></textarea>\n      <span class=\"hint\">Plain language, one change per line · 0 / 280</span>\n    </label>\n  </div>\n</div>"
  },
  {
   "id": "checkbox-row",
   "number": "10",
   "name": "Checkbox rows",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "inputs",
    "forms",
    "preferences"
   ],
   "desc": "Full-row checkboxes with a bold lead-in and a plain explanation, sized for comfortable tapping.",
   "when": "Use when each option needs a sentence of context; switch to a segmented control for two or three mutually exclusive choices.",
   "a11y": "Each input sits inside its label with a 44px row, focus follows the checkbox, and accent-color inherits the primary role.",
   "source": "Local form primitive in components.css; option-row anatomy from references/component-taxonomy.md.",
   "states": [
    "Unchecked",
    "Checked",
    "Mixed",
    "Hover",
    "Focus-visible",
    "Disabled"
   ],
   "related": [
    "toggle-chips",
    "field-stack",
    "signup-inline"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"checkbox-row\"><input type=\"checkbox\" checked><span><strong>Weekly digest</strong> — one email with the new patterns.</span></label>\n  <label class=\"checkbox-row\"><input type=\"checkbox\"><span><strong>Research updates</strong> — tell me when a dossier changes.</span></label>\n  <label class=\"checkbox-row\"><input type=\"checkbox\" checked><span><strong>Product tips</strong> — occasional notes on new features.</span></label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"checkbox-row\"><input type=\"checkbox\" checked tabindex=\"-1\"><span><strong>Weekly digest</strong> — one email with the new patterns.</span></label>\n    <label class=\"checkbox-row\"><input type=\"checkbox\" tabindex=\"-1\"><span><strong>Research updates</strong> — tell me when a dossier changes.</span></label>\n    <label class=\"checkbox-row\"><input type=\"checkbox\" checked tabindex=\"-1\"><span><strong>Product tips</strong> — occasional notes on new features.</span></label>\n  </div>\n</div>"
  },
  {
   "id": "signup-inline",
   "number": "11",
   "name": "Inline signup",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "inputs",
    "forms",
    "conversion"
   ],
   "desc": "A single-field signup that sits inside a section: email, one primary button and a quiet privacy hint.",
   "when": "Use when the next step is low-commitment; if more than two fields are needed, link to a real form instead.",
   "a11y": "The email input has an accessible name, the button names the outcome, and the privacy hint stays outside the placeholder.",
   "source": "Local form and button primitives; inline capture pattern observed across landing pages catalogued in research/refero.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Submitting",
    "Success",
    "Error"
   ],
   "related": [
    "field-stack",
    "button-matrix",
    "notice-banner"
   ],
   "code": "<div class=\"lib-signup\">\n  <div class=\"field\">\n    <span class=\"label\">Get the field notes</span>\n    <div class=\"lib-signup__row\">\n      <input class=\"input\" type=\"email\" placeholder=\"you@studio.com\" autocomplete=\"off\" aria-label=\"Email address\">\n      <button class=\"btn btn--primary\" type=\"button\">Join</button>\n    </div>\n    <span class=\"hint\">One short email a month. Unsubscribe in one click.</span>\n  </div>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-signup\">\n    <div class=\"field\">\n      <span class=\"label\">Get the field notes</span>\n      <div class=\"lib-signup__row\">\n        <input class=\"input\" type=\"email\" placeholder=\"you@studio.com\" autocomplete=\"off\" aria-label=\"Email address\" tabindex=\"-1\">\n        <button class=\"btn btn--primary\" type=\"button\" tabindex=\"-1\">Join</button>\n      </div>\n      <span class=\"hint\">One short email a month. Unsubscribe in one click.</span>\n    </div>\n  </div>\n</div>"
  },
  {
   "id": "search-input",
   "number": "12",
   "name": "Search input",
   "family": "forms",
   "familyLabel": "Forms & Inputs",
   "category": "forms",
   "tags": [
    "inputs",
    "forms",
    "search"
   ],
   "desc": "The search box used on this page: leading magnifier icon, keyboard hint and a clear button that appears once there is a query.",
   "when": "Use for filtering a known set on the same screen; for site-wide search give it its own landmark and route.",
   "a11y": "Input type search with a real label, a visible slash shortcut, Escape clears the query, and the clear button is keyboard reachable.",
   "source": "Library search shell in library/library.css; search affordances compared with Kokonut UI Pro command menus (research/kokonut-ui-pro.md).",
   "states": [
    "Empty",
    "Hover",
    "Focus-visible",
    "Typing",
    "Has results",
    "No results",
    "Cleared"
   ],
   "related": [
    "field-stack",
    "empty-state",
    "toggle-chips"
   ],
   "code": "<div class=\"lib-form-demo\">\n  <label class=\"field\">\n    <span class=\"label\">Search patterns</span>\n    <span class=\"lib-search__wrap has-value\">\n      <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg>\n      <input class=\"input\" type=\"search\" value=\"agent\" placeholder=\"Search names, traits, notes…\" autocomplete=\"off\">\n      <span class=\"lib-search__clear\" aria-hidden=\"true\">×</span>\n    </span>\n    <span class=\"hint\">Press / to focus · Esc clears</span>\n  </label>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-form-demo\">\n    <label class=\"field\">\n      <span class=\"label\">Search patterns</span>\n      <span class=\"lib-search__wrap has-value\">\n        <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg>\n        <input class=\"input\" type=\"search\" value=\"agent\" placeholder=\"Search names, traits, notes…\" autocomplete=\"off\" tabindex=\"-1\">\n        <span class=\"lib-search__clear\" aria-hidden=\"true\">×</span>\n      </span>\n      <span class=\"hint\">Press / to focus · Esc clears</span>\n    </label>\n  </div>\n</div>"
  },
  {
   "id": "badge-set",
   "number": "13",
   "name": "Badge set",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "metadata",
    "badges"
   ],
   "desc": "Tone badges for status, category and version labels, paired with live and idle status dots.",
   "when": "Use a badge only when the label changes how someone reads the item beside it. If every row has three badges, none of them are signals.",
   "a11y": "Each badge carries a word or number, so tone is never the only signal; decorative dots sit beside text, and mono badges are reserved for literal tokens like class names.",
   "source": "Local primitive in components.css with tone variants listed in references/component-taxonomy.md; status-dot pairing follows the status guidance in references/accessibility-performance.md.",
   "states": [
    "Primary",
    "Highlight",
    "Success",
    "Warning",
    "Danger",
    "Info",
    "Mono",
    "Live",
    "Idle"
   ],
   "related": [
    "avatar-stack",
    "stat-figure",
    "toggle-chips"
   ],
   "code": "<div class=\"lib-row lib-row--center\">\n  <span class=\"badge badge--primary\">Primary</span>\n  <span class=\"badge badge--highlight\">Highlight</span>\n  <span class=\"badge badge--success\">Success</span>\n  <span class=\"badge badge--warning\">Warning</span>\n  <span class=\"badge badge--danger\">Danger</span>\n  <span class=\"badge badge--info\">Info</span>\n</div>\n<div class=\"lib-row lib-row--center\">\n  <span class=\"badge badge--mono\">.badge--mono</span>\n  <span class=\"badge\"><i class=\"status-dot status-dot--live\" aria-hidden=\"true\"></i> Live</span>\n  <span class=\"badge\"><i class=\"status-dot\" aria-hidden=\"true\"></i> Idle</span>\n</div>\n<p class=\"lib-note\">Tone and words together · never colour alone</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-row lib-row--center\">\n    <span class=\"badge badge--primary\">Primary</span>\n    <span class=\"badge badge--highlight\">Highlight</span>\n    <span class=\"badge badge--success\">Success</span>\n    <span class=\"badge badge--warning\">Warning</span>\n    <span class=\"badge badge--danger\">Danger</span>\n    <span class=\"badge badge--info\">Info</span>\n  </div>\n  <div class=\"lib-row lib-row--center\">\n    <span class=\"badge badge--mono\">.badge--mono</span>\n    <span class=\"badge\"><i class=\"status-dot status-dot--live\" aria-hidden=\"true\"></i> Live</span>\n    <span class=\"badge\"><i class=\"status-dot\" aria-hidden=\"true\"></i> Idle</span>\n  </div>\n  <p class=\"lib-note\">Tone and words together · never colour alone</p>\n</div>"
  },
  {
   "id": "stat-figure",
   "number": "14",
   "name": "Stat figure",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "data",
    "metadata"
   ],
   "desc": "A display-face number with a short label underneath — the evidence unit for ledgers and proof sections.",
   "when": "Use three to five per band, each traceable to a real file or run. A figure nobody can check is decoration with a decimal point.",
   "a11y": "Values use tabular numerals and stay as plain text, so they read in order; the label is a complete phrase rather than a unit-less fragment.",
   "source": "Local primitive in components.css; ledger structure informed by the evidence sections catalogued in research/refero.md and the proof guidance in references/landing-page-blueprint.md.",
   "states": [
    "Default",
    "Compact",
    "With suffix",
    "Inverse surface"
   ],
   "related": [
    "count-up-figure",
    "sparkline-chart",
    "progress-meter"
   ],
   "code": "<div class=\"lib-stat-row\">\n  <div class=\"stat\"><span class=\"stat__value\">1,201</span><span class=\"stat__label\">Site styles</span></div>\n  <div class=\"stat\"><span class=\"stat__value\">44</span><span class=\"stat__label\">Directions</span></div>\n  <div class=\"stat\"><span class=\"stat__value\">17</span><span class=\"stat__label\">Audit checks</span></div>\n</div>\n<p class=\"lib-note\">One idea per figure · label names the unit</p>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-stat-row\">\n    <div class=\"stat\"><span class=\"stat__value\">1,201</span><span class=\"stat__label\">Site styles</span></div>\n    <div class=\"stat\"><span class=\"stat__value\">44</span><span class=\"stat__label\">Directions</span></div>\n    <div class=\"stat\"><span class=\"stat__value\">17</span><span class=\"stat__label\">Audit checks</span></div>\n  </div>\n  <p class=\"lib-note\">One idea per figure · label names the unit</p>\n</div>"
  },
  {
   "id": "avatar-stack",
   "number": "15",
   "name": "Avatar stack",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "metadata",
    "avatars"
   ],
   "desc": "Initials avatars in three sizes, overlapping in a stack that suggests a group without needing photos.",
   "when": "Use initials when no real portrait exists and leaning on stock faces would be dishonest; show a count beside the stack when the group matters.",
   "a11y": "Decorative initials sit behind aria-hidden; when the group is meaningful, pair the stack with real text such as a count or a list of names.",
   "source": "Local primitive in components.css; avatar sizes compared across HeroUI and Kokonut UI Pro account menus (research/heroui.md, research/kokonut-ui-pro.md).",
   "states": [
    "Single",
    "Stacked",
    "Small",
    "Default",
    "Large",
    "Tone"
   ],
   "related": [
    "badge-set",
    "chat-thread",
    "testimonial-card"
   ],
   "code": "<div class=\"avatar-stack\">\n  <span class=\"avatar\" aria-hidden=\"true\">AL</span>\n  <span class=\"avatar\" aria-hidden=\"true\">MK</span>\n  <span class=\"avatar\" aria-hidden=\"true\">JR</span>\n  <span class=\"avatar\" aria-hidden=\"true\">SO</span>\n</div>\n<div class=\"lib-row lib-row--center\">\n  <span class=\"avatar avatar--sm lib-avatar--ink\" aria-hidden=\"true\">DI</span>\n  <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n  <span class=\"avatar avatar--lg lib-avatar--alt\" aria-hidden=\"true\">✦</span>\n</div>\n<p class=\"lib-note\">Small · default · large · 2px ring on stacked edges</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"avatar-stack\">\n    <span class=\"avatar\" aria-hidden=\"true\">AL</span>\n    <span class=\"avatar\" aria-hidden=\"true\">MK</span>\n    <span class=\"avatar\" aria-hidden=\"true\">JR</span>\n    <span class=\"avatar\" aria-hidden=\"true\">SO</span>\n  </div>\n  <div class=\"lib-row lib-row--center\">\n    <span class=\"avatar avatar--sm lib-avatar--ink\" aria-hidden=\"true\">DI</span>\n    <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n    <span class=\"avatar avatar--lg lib-avatar--alt\" aria-hidden=\"true\">✦</span>\n  </div>\n  <p class=\"lib-note\">Small · default · large · 2px ring on stacked edges</p>\n</div>"
  },
  {
   "id": "quote-card",
   "number": "16",
   "name": "Quote card",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "editorial",
    "quotes"
   ],
   "desc": "A serif pull quote with an attribution row, sized to sit inside a card or beside a column of text.",
   "when": "Use a quote when the words themselves do the persuading; keep it to two sentences and always attribute it.",
   "a11y": "Markup uses blockquote with a figcaption attribution, so assistive tech announces it as a quotation and names the speaker.",
   "source": "Local primitive in components.css; editorial pull-quote rhythm from the serif accents documented in research/refero/style-atlas.md.",
   "states": [
    "Default",
    "Compact",
    "Tinted surface",
    "Long-form"
   ],
   "related": [
    "testimonial-card",
    "avatar-stack",
    "section-header"
   ],
   "code": "<figure class=\"card quote\">\n  <blockquote>“Taste is a set of decisions you can write down, reuse and audit.”</blockquote>\n  <figcaption><span class=\"avatar avatar--sm\" aria-hidden=\"true\">DI</span><span><strong>Field Guide No. 01</strong><br>Design Intelligence</span></figcaption>\n</figure>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <figure class=\"card quote\">\n    <blockquote>“Taste is a set of decisions you can write down, reuse and audit.”</blockquote>\n    <figcaption><span class=\"avatar avatar--sm\" aria-hidden=\"true\">DI</span><span><strong>Field Guide No. 01</strong><br>Design Intelligence</span></figcaption>\n  </figure>\n</div>"
  },
  {
   "id": "sparkline-chart",
   "number": "17",
   "name": "Sparkline chart",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "data",
    "charts"
   ],
   "desc": "A compact bar chart for a single trend: one peak highlighted in lime, values and axes kept in mono.",
   "when": "Use when the shape of a change matters more than exact values; provide the real numbers in text nearby for anyone who needs them.",
   "a11y": "Bars are decorative and hidden from assistive tech; the headline value is real text and the chart carries a figure caption so the trend is still stated.",
   "source": "Bar sparkline pattern extracted from Bklit UI chart blocks (research/bklit-ui.md), rebuilt with CSS grid and custom properties.",
   "states": [
    "Default",
    "With peak",
    "Single series",
    "Loading"
   ],
   "related": [
    "stat-figure",
    "count-up-figure",
    "progress-meter"
   ],
   "code": "<figure class=\"lib-chart\">\n  <figcaption class=\"lib-chart__head\">\n    <span class=\"mono\">Weekly installs</span>\n    <span class=\"lib-chart__value\">2,408 <span class=\"badge badge--success\">+18%</span></span>\n  </figcaption>\n  <div class=\"spark-chart\" aria-hidden=\"true\">\n    <span class=\"spark-chart__bar\" style=\"--h: 34%; --i: 0\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 42%; --i: 1\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 38%; --i: 2\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 55%; --i: 3\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 49%; --i: 4\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 63%; --i: 5\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 58%; --i: 6\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 71%; --i: 7\"></span>\n    <span class=\"spark-chart__bar\" style=\"--h: 66%; --i: 8\"></span>\n    <span class=\"spark-chart__bar spark-chart__bar--peak\" style=\"--h: 92%; --i: 9\"></span>\n  </div>\n  <div class=\"spark-chart__axis\" aria-hidden=\"true\"><span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span></div>\n</figure>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <figure class=\"lib-chart\">\n    <figcaption class=\"lib-chart__head\">\n      <span class=\"mono\">Weekly installs</span>\n      <span class=\"lib-chart__value\">2,408 <span class=\"badge badge--success\">+18%</span></span>\n    </figcaption>\n    <div class=\"spark-chart\" aria-hidden=\"true\">\n      <span class=\"spark-chart__bar\" style=\"--h: 34%; --i: 0\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 42%; --i: 1\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 38%; --i: 2\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 55%; --i: 3\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 49%; --i: 4\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 63%; --i: 5\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 58%; --i: 6\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 71%; --i: 7\"></span>\n      <span class=\"spark-chart__bar\" style=\"--h: 66%; --i: 8\"></span>\n      <span class=\"spark-chart__bar spark-chart__bar--peak\" style=\"--h: 92%; --i: 9\"></span>\n    </div>\n    <div class=\"spark-chart__axis\" aria-hidden=\"true\"><span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span></div>\n  </figure>\n</div>"
  },
  {
   "id": "skeleton-loader",
   "number": "18",
   "name": "Skeleton loader",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "loading",
    "feedback"
   ],
   "desc": "A placeholder card that mirrors the final layout so content arrives without a shift.",
   "when": "Use for waits longer than a moment when you know the shape of the result; after a few seconds, add a spoken status or switch to a spinner with a label.",
   "a11y": "The wrapper exposes role=status with a label; the shimmering shapes themselves are aria-hidden, and reduced motion stops the sweep.",
   "source": "Skeleton primitives in patterns.css; loading-state anatomy compared across HeroUI Pro and Kokonut UI Pro (research/heroui.md, research/kokonut-ui-pro.md).",
   "states": [
    "Card",
    "Avatar",
    "Lines",
    "Block",
    "Reduced motion"
   ],
   "related": [
    "busy-button",
    "thinking-indicator",
    "empty-state"
   ],
   "code": "<div class=\"lib-skeleton-card\" role=\"status\" aria-label=\"Loading saved searches\">\n  <span class=\"skeleton skeleton--circle\" aria-hidden=\"true\"></span>\n  <div class=\"lib-skeleton-lines\" aria-hidden=\"true\">\n    <span class=\"skeleton skeleton--line\" style=\"--w: 62%\"></span>\n    <span class=\"skeleton skeleton--line\" style=\"--w: 92%\"></span>\n    <span class=\"skeleton skeleton--line\" style=\"--w: 44%\"></span>\n    <span class=\"skeleton skeleton--block\" style=\"--h: 3rem\"></span>\n  </div>\n</div>\n<p class=\"lib-note\">Mirrors the final card's shape so nothing jumps</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-skeleton-card\" role=\"status\" aria-label=\"Loading saved searches\">\n    <span class=\"skeleton skeleton--circle\" aria-hidden=\"true\"></span>\n    <div class=\"lib-skeleton-lines\" aria-hidden=\"true\">\n      <span class=\"skeleton skeleton--line\" style=\"--w: 62%\"></span>\n      <span class=\"skeleton skeleton--line\" style=\"--w: 92%\"></span>\n      <span class=\"skeleton skeleton--line\" style=\"--w: 44%\"></span>\n      <span class=\"skeleton skeleton--block\" style=\"--h: 3rem\"></span>\n    </div>\n  </div>\n  <p class=\"lib-note\">Mirrors the final card's shape so nothing jumps</p>\n</div>"
  },
  {
   "id": "notice-banner",
   "number": "19",
   "name": "Notice banner",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "feedback",
    "alerts"
   ],
   "desc": "Inline alerts for success, warning and danger, each with a mark, a short title and one sentence of next step.",
   "when": "Use beside the thing that changed or failed; reserve danger alerts for real blocks and never leave a notice on screen after it stops being true.",
   "a11y": "Tone is carried by a word and an icon, not colour alone; role=status is polite while role=alert interrupts only for failures that need attention now.",
   "source": "Notice primitive in patterns.css; alert anatomy and tone rules from references/accessibility-performance.md and the error patterns in research/kokonut-ui-pro.md.",
   "states": [
    "Info",
    "Success",
    "Warning",
    "Danger",
    "Dismissed"
   ],
   "related": [
    "input-states",
    "approval-card",
    "empty-state"
   ],
   "code": "<div class=\"notice notice--success\" role=\"status\">\n  <span class=\"notice__icon\" aria-hidden=\"true\">✓</span>\n  <div><strong>Audit passed</strong>All 17 checks returned green on the last run.</div>\n</div>\n<div class=\"notice notice--warning\" role=\"status\">\n  <span class=\"notice__icon\" aria-hidden=\"true\">!</span>\n  <div><strong>Two references are stale</strong>Refresh the Refero catalog before quoting counts.</div>\n</div>\n<div class=\"notice notice--danger\" role=\"alert\">\n  <span class=\"notice__icon\" aria-hidden=\"true\">×</span>\n  <div><strong>Copy was blocked</strong>Select the recipe and press Ctrl+C instead.</div>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"notice notice--success\" role=\"status\">\n    <span class=\"notice__icon\" aria-hidden=\"true\">✓</span>\n    <div><strong>Audit passed</strong>All 17 checks returned green on the last run.</div>\n  </div>\n  <div class=\"notice notice--warning\" role=\"status\">\n    <span class=\"notice__icon\" aria-hidden=\"true\">!</span>\n    <div><strong>Two references are stale</strong>Refresh the Refero catalog before quoting counts.</div>\n  </div>\n  <div class=\"notice notice--danger\" role=\"alert\">\n    <span class=\"notice__icon\" aria-hidden=\"true\">×</span>\n    <div><strong>Copy was blocked</strong>Select the recipe and press Ctrl+C instead.</div>\n  </div>\n</div>"
  },
  {
   "id": "progress-meter",
   "number": "20",
   "name": "Progress meter",
   "family": "display",
   "familyLabel": "Display & Metadata",
   "category": "data",
   "tags": [
    "display",
    "progress",
    "feedback",
    "data"
   ],
   "desc": "A labelled progress bar with three tones and a mono percentage that names the value in text.",
   "when": "Use when progress is measurable and the wait is long enough to matter; for unknown durations use a busy button or a thinking indicator instead.",
   "a11y": "The track exposes role=progressbar with aria-valuemin, aria-valuemax and aria-valuenow, and the percentage is written out beside the label.",
   "source": "Meter primitive in patterns.css; progress feedback guidance from references/accessibility-performance.md, tone mapping aligned with HeroUI Pro progress examples (research/heroui.md).",
   "states": [
    "Default",
    "Highlight",
    "Success",
    "Indeterminate"
   ],
   "related": [
    "skeleton-loader",
    "busy-button",
    "agent-run-steps"
   ],
   "code": "<div class=\"meter\">\n  <div class=\"meter__head\"><span class=\"meter__label\">Research imported</span><span class=\"meter__value\">74%</span></div>\n  <div class=\"meter__track\" role=\"progressbar\" aria-label=\"Research imported\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"74\"><span class=\"meter__bar\" style=\"--value: 74%\"></span></div>\n</div>\n<div class=\"meter meter--highlight\">\n  <div class=\"meter__head\"><span class=\"meter__label\">References reviewed</span><span class=\"meter__value\">50%</span></div>\n  <div class=\"meter__track\" role=\"progressbar\" aria-label=\"References reviewed\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"50\"><span class=\"meter__bar\" style=\"--value: 50%\"></span></div>\n</div>\n<div class=\"meter meter--success\">\n  <div class=\"meter__head\"><span class=\"meter__label\">Audit checks</span><span class=\"meter__value\">17 / 17</span></div>\n  <div class=\"meter__track\" role=\"progressbar\" aria-label=\"Audit checks\" aria-valuemin=\"0\" aria-valuemax=\"17\" aria-valuenow=\"17\"><span class=\"meter__bar\" style=\"--value: 100%\"></span></div>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"meter\">\n    <div class=\"meter__head\"><span class=\"meter__label\">Research imported</span><span class=\"meter__value\">74%</span></div>\n    <div class=\"meter__track\" role=\"progressbar\" aria-label=\"Research imported\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"74\"><span class=\"meter__bar\" style=\"--value: 74%\"></span></div>\n  </div>\n  <div class=\"meter meter--highlight\">\n    <div class=\"meter__head\"><span class=\"meter__label\">References reviewed</span><span class=\"meter__value\">50%</span></div>\n    <div class=\"meter__track\" role=\"progressbar\" aria-label=\"References reviewed\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"50\"><span class=\"meter__bar\" style=\"--value: 50%\"></span></div>\n  </div>\n  <div class=\"meter meter--success\">\n    <div class=\"meter__head\"><span class=\"meter__label\">Audit checks</span><span class=\"meter__value\">17 / 17</span></div>\n    <div class=\"meter__track\" role=\"progressbar\" aria-label=\"Audit checks\" aria-valuemin=\"0\" aria-valuemax=\"17\" aria-valuenow=\"17\"><span class=\"meter__bar\" style=\"--value: 100%\"></span></div>\n  </div>\n</div>"
  },
  {
   "id": "feature-card",
   "number": "21",
   "name": "Feature card",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "cards",
    "surfaces",
    "core"
   ],
   "desc": "The repeating unit of a feature section: icon, label, claim, a line of proof and one onward link.",
   "when": "Use when each feature needs a sentence of explanation; if the claim fits in five words, a compact list row serves the visitor better.",
   "a11y": "The card is an article with a real heading; the icon is aria-hidden and the arrow link keeps its href and underline affordance.",
   "source": "Local card primitive in components.css; feature-card anatomy compared across HeroUI, Kokonut UI Pro and the landing sections catalogued in research/refero.md.",
   "states": [
    "Default",
    "Hover",
    "Focus-within",
    "Interactive",
    "Flat",
    "With link"
   ],
   "related": [
    "spotlight-card",
    "glow-card",
    "bento-grid"
   ],
   "code": "<article class=\"card\">\n  <span class=\"card__icon\" aria-hidden=\"true\">✦</span>\n  <p class=\"card__eyebrow\">Pattern 21</p>\n  <h3 class=\"card__title\">Feature card</h3>\n  <p class=\"card__text\">Icon, label, claim and one line of proof — the repeating unit of a feature section.</p>\n  <div class=\"card__footer\">\n    <span class=\"badge\">Default</span>\n    <a class=\"link-arrow\" href=\"#\">Read more</a>\n  </div>\n</article>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <article class=\"card\">\n    <span class=\"card__icon\" aria-hidden=\"true\">✦</span>\n    <p class=\"card__eyebrow\">Pattern 21</p>\n    <h3 class=\"card__title\">Feature card</h3>\n    <p class=\"card__text\">Icon, label, claim and one line of proof — the repeating unit of a feature section.</p>\n    <div class=\"card__footer\">\n      <span class=\"badge\">Default</span>\n      <a class=\"link-arrow\" href=\"#\" tabindex=\"-1\">Read more</a>\n    </div>\n  </article>\n</div>"
  },
  {
   "id": "spotlight-card",
   "number": "22",
   "name": "Spotlight card",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "cards",
    "surfaces",
    "glow"
   ],
   "desc": "A card whose background catches a soft radial spotlight that follows the pointer on hover.",
   "when": "Use on one or two cards in a grid to reward exploration; if every tile chases the cursor the page stops feeling calm.",
   "a11y": "The effect is purely decorative and hover-only, so touch and keyboard users get the same static card; reduced motion disables the tracker entirely.",
   "source": "Pointer-tracked glow card extracted from Cult UI (research/cult-ui.md); implemented in components.css and motion.js as initPointerGlow.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Touched",
    "Reduced motion"
   ],
   "related": [
    "feature-card",
    "glow-card",
    "inverse-card"
   ],
   "code": "<article class=\"card card--interactive lib-hover-card\" data-glow>\n  <span class=\"card__icon\" aria-hidden=\"true\">◈</span>\n  <h3 class=\"card__title\">Spotlight card</h3>\n  <p class=\"card__text\">A pointer-tracked radial wash that appears over the card's own background on hover.</p>\n  <div class=\"card__footer\">\n    <span class=\"badge badge--primary\">data-glow</span>\n    <span class=\"mono\">hover</span>\n  </div>\n</article>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <article class=\"card card--interactive lib-hover-card\" data-glow>\n    <span class=\"card__icon\" aria-hidden=\"true\">◈</span>\n    <h3 class=\"card__title\">Spotlight card</h3>\n    <p class=\"card__text\">A pointer-tracked radial wash that appears over the card's own background on hover.</p>\n    <div class=\"card__footer\">\n      <span class=\"badge badge--primary\">data-glow</span>\n      <span class=\"mono\">hover</span>\n    </div>\n  </article>\n</div>"
  },
  {
   "id": "glow-card",
   "number": "23",
   "name": "Glow card",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "cards",
    "surfaces",
    "glow"
   ],
   "desc": "A card marked by a single gradient hairline and a soft corner wash, without animating anything.",
   "when": "Use for the one highlighted card in a row — a featured plan, a new pattern, a recommended next step.",
   "a11y": "Emphasis is carried by border, wash and position rather than colour alone; the heading inside stays a real heading and the copy remains plain text.",
   "source": "Gradient-hairline card pattern studied in Cult UI (research/cult-ui.md), rebuilt token-only as .lib-glow in patterns.css.",
   "states": [
    "Default",
    "Hover",
    "Focus-within",
    "Inverse theme",
    "Reduced motion"
   ],
   "related": [
    "spotlight-card",
    "pricing-card",
    "feature-card"
   ],
   "code": "<article class=\"lib-glow\">\n  <span class=\"lib-glow__meta\">Gradient hairline · zero animation</span>\n  <h3 class=\"lib-glow__title\">Glow card</h3>\n  <p class=\"lib-copy\">A single gradient hairline and soft corner wash mark the card without lighting up everything around it.</p>\n</article>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <article class=\"lib-glow\">\n    <span class=\"lib-glow__meta\">Gradient hairline · zero animation</span>\n    <h3 class=\"lib-glow__title\">Glow card</h3>\n    <p class=\"lib-copy\">A single gradient hairline and soft corner wash mark the card without lighting up everything around it.</p>\n  </article>\n</div>"
  },
  {
   "id": "inverse-card",
   "number": "24",
   "name": "Inverse card",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "cards",
    "surfaces",
    "inverse"
   ],
   "desc": "A card that swaps ink and paper: dark in light mode, a lifted light slab in dark mode.",
   "when": "Use to make one statement in a grid, such as a key metric or a featured plan; two inverse cards side by side cancel each other out.",
   "a11y": "Text and badges inside the card switch to inverse roles together, keeping contrast above AA in both themes.",
   "source": "Local card variant in components.css; inversion as a single-point emphasis follows the pacing guidance in references/visual-foundations.md.",
   "states": [
    "Light theme",
    "Dark theme",
    "With stat",
    "With footer"
   ],
   "related": [
    "glow-card",
    "spotlight-card",
    "stat-figure"
   ],
   "code": "<article class=\"card card--inverse\">\n  <p class=\"card__eyebrow\">Inverse surface</p>\n  <h3 class=\"card__title\">Flips with the theme</h3>\n  <p class=\"card__text\">In light mode it is ink-dark; in dark mode it lifts to a lighter slab. The roles stay the same.</p>\n  <div class=\"card__footer\">\n    <span class=\"badge badge--mono\">.card--inverse</span>\n    <span class=\"mono\">AA both ways</span>\n  </div>\n</article>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <article class=\"card card--inverse\">\n    <p class=\"card__eyebrow\">Inverse surface</p>\n    <h3 class=\"card__title\">Flips with the theme</h3>\n    <p class=\"card__text\">In light mode it is ink-dark; in dark mode it lifts to a lighter slab. The roles stay the same.</p>\n    <div class=\"card__footer\">\n      <span class=\"badge badge--mono\">.card--inverse</span>\n      <span class=\"mono\">AA both ways</span>\n    </div>\n  </article>\n</div>"
  },
  {
   "id": "bento-grid",
   "number": "25",
   "name": "Bento grid",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "cards",
    "layout",
    "surfaces"
   ],
   "desc": "A bento layout where one wide tile leads and smaller tiles support it, built from span modifiers.",
   "when": "Use for a section of three to six uneven ideas; keep one lead tile per bento and let the rest stay compact.",
   "a11y": "Reading order follows the DOM, so the lead tile comes first in source; tiles are articles with real headings, not positioned divs.",
   "source": "Local bento primitive in components.css; editorial bento compositions surveyed across the landing pages catalogued in research/refero.md and research/aceternity-ui.md.",
   "states": [
    "Wide lead",
    "Half",
    "Third",
    "Tall",
    "Compact"
   ],
   "related": [
    "feature-card",
    "inverse-card",
    "section-header"
   ],
   "code": "<div class=\"bento lib-bento\">\n  <article class=\"card bento__item\">\n    <p class=\"card__eyebrow\">Lead tile</p>\n    <h3 class=\"card__title\">Compose a bento from span, not noise</h3>\n  </article>\n  <article class=\"card card--inset bento__item\">\n    <div class=\"stat\"><span class=\"stat__value\">12</span><span class=\"stat__label\">Semantic roles</span></div>\n  </article>\n  <article class=\"card bento__item\">\n    <p class=\"card__eyebrow\">Rule</p>\n    <p class=\"card__text\">One idea per tile, one accent per row.</p>\n  </article>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"bento lib-bento\">\n    <article class=\"card bento__item\">\n      <p class=\"card__eyebrow\">Lead tile</p>\n      <h3 class=\"card__title\">Compose a bento from span, not noise</h3>\n    </article>\n    <article class=\"card card--inset bento__item\">\n      <div class=\"stat\"><span class=\"stat__value\">12</span><span class=\"stat__label\">Semantic roles</span></div>\n    </article>\n    <article class=\"card bento__item\">\n      <p class=\"card__eyebrow\">Rule</p>\n      <p class=\"card__text\">One idea per tile, one accent per row.</p>\n    </article>\n  </div>\n</div>"
  },
  {
   "id": "grain-surface",
   "number": "26",
   "name": "Grain surface",
   "family": "surfaces",
   "familyLabel": "Surfaces",
   "category": "surfaces",
   "tags": [
    "surfaces",
    "texture",
    "ambient",
    "shader"
   ],
   "desc": "A static gradient-and-grain poster that stands in for a field shader when WebGL is too expensive.",
   "when": "Use as a hero backdrop or section feature when the page already has enough motion; it reads as depth without a canvas.",
   "a11y": "It is a decorative background: text sits on an opaque-enough wash and the grain layer is pointer-events none and hidden from assistive tech.",
   "source": "Dot-grain gradient surface distilled from Shaders field backgrounds (research/shaders.md) and rendered with tokens as .grain-surface in patterns.css.",
   "states": [
    "Default",
    "Dark theme",
    "Reduced motion",
    "With copy"
   ],
   "related": [
    "field-plate",
    "glow-card",
    "spotlight-card"
   ],
   "code": "<div class=\"grain-surface\">\n  <span class=\"lib-grain__label\">Shader poster · CSS only</span>\n  <p class=\"lib-grain__title\">Grain over gradient</p>\n  <p class=\"lib-grain__text\">A static poster that stands in for a field shader when JavaScript or GPU budget is tight.</p>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"grain-surface\">\n    <span class=\"lib-grain__label\">Shader poster · CSS only</span>\n    <p class=\"lib-grain__title\">Grain over gradient</p>\n    <p class=\"lib-grain__text\">A static poster that stands in for a field shader when JavaScript or GPU budget is tight.</p>\n  </div>\n</div>"
  },
  {
   "id": "site-header-bar",
   "number": "27",
   "name": "Site header bar",
   "family": "nav",
   "familyLabel": "Navigation & Chrome",
   "category": "navigation",
   "tags": [
    "chrome",
    "navigation",
    "surfaces"
   ],
   "desc": "A quiet sticky header: brand mark, four text links, a theme toggle and one primary action.",
   "when": "Use one header per site with no more than five links; move anything longer into the footer or a drawer.",
   "a11y": "The bar is a banner landmark with a labelled nav; links meet the 44px target on touch, the active item sets aria-current, and the toggle announces its state with aria-pressed.",
   "source": "Local chrome primitive in components.css; header density compared across the landing pages catalogued in research/refero.md and the navigation notes in references/component-taxonomy.md.",
   "states": [
    "At top",
    "Scrolled",
    "Dark theme",
    "Current page",
    "Mobile drawer"
   ],
   "related": [
    "footer-grid",
    "breadcrumb-trail",
    "tab-switcher"
   ],
   "code": "<header class=\"site-header lib-demo-header\">\n  <div class=\"site-header__inner\">\n    <span class=\"brand\"><span class=\"brand__mark\" aria-hidden=\"true\">DI</span><span>Field notes</span></span>\n    <span class=\"nav\">\n      <a class=\"nav__link\" href=\"#\">Work</a>\n      <a class=\"nav__link\" href=\"#\">Notes</a>\n      <a class=\"nav__link\" href=\"#\" aria-current=\"page\">Library</a>\n    </span>\n    <button class=\"btn btn--primary btn--sm\" type=\"button\">Start</button>\n  </div>\n</header>\n<p class=\"lib-note lib-note--start\">Sticky · glass once scrolled · one primary action</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <header class=\"site-header lib-demo-header\">\n    <div class=\"site-header__inner\">\n      <span class=\"brand\"><span class=\"brand__mark\" aria-hidden=\"true\">DI</span><span>Field notes</span></span>\n      <span class=\"nav\">\n        <a class=\"nav__link\" href=\"#\" tabindex=\"-1\">Work</a>\n        <a class=\"nav__link\" href=\"#\" tabindex=\"-1\">Notes</a>\n        <a class=\"nav__link\" href=\"#\" aria-current=\"page\" tabindex=\"-1\">Library</a>\n      </span>\n      <button class=\"btn btn--primary btn--sm\" type=\"button\" tabindex=\"-1\">Start</button>\n    </div>\n  </header>\n  <p class=\"lib-note lib-note--start\">Sticky · glass once scrolled · one primary action</p>\n</div>"
  },
  {
   "id": "breadcrumb-trail",
   "number": "28",
   "name": "Breadcrumb trail",
   "family": "nav",
   "familyLabel": "Navigation & Chrome",
   "category": "navigation",
   "tags": [
    "navigation",
    "chrome"
   ],
   "desc": "A compact trail that shows where a pattern sits inside the catalogue and links every ancestor.",
   "when": "Use on detail views deeper than two levels; on a flat one-page index it only repeats the heading.",
   "a11y": "A nav landmark labelled Breadcrumb wraps an ordered list; the final item uses aria-current=page and is not a link.",
   "source": "Local pattern in library/library.css; breadcrumb guidance from references/component-taxonomy.md, styled after the quiet doc chrome in research/refero.md.",
   "states": [
    "First level",
    "Deep path",
    "Long labels",
    "Overflow wrap"
   ],
   "related": [
    "tab-switcher",
    "site-header-bar",
    "footer-grid"
   ],
   "code": "<nav class=\"lib-crumbs\" aria-label=\"Breadcrumb\">\n  <ol>\n    <li><a href=\"#\">Library</a></li>\n    <li><a href=\"#\">Surfaces</a></li>\n    <li><span aria-current=\"page\">Bento grid</span></li>\n  </ol>\n</nav>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <nav class=\"lib-crumbs\" aria-label=\"Breadcrumb\">\n    <ol>\n      <li><a href=\"#\" tabindex=\"-1\">Library</a></li>\n      <li><a href=\"#\" tabindex=\"-1\">Surfaces</a></li>\n      <li><span aria-current=\"page\">Bento grid</span></li>\n    </ol>\n  </nav>\n</div>"
  },
  {
   "id": "tab-switcher",
   "number": "29",
   "name": "Tab switcher",
   "family": "nav",
   "familyLabel": "Navigation & Chrome",
   "category": "navigation",
   "tags": [
    "navigation",
    "tabs",
    "disclosure"
   ],
   "desc": "A three-tab control with one shared panel area, switching content in place without reloading.",
   "when": "Use for two to five peer views of the same object; if the tabs would each need their own heading and URL, use separate sections instead.",
   "a11y": "Roles tablist, tab and tabpanel are wired with aria-controls and aria-labelledby; arrow keys, Home and End move between tabs, and only the active tab is in the tab order.",
   "source": "Local tablist primitive in components.css extended with .tab-panel in patterns.css; behaviour follows the WAI-ARIA tabs pattern referenced in references/component-taxonomy.md.",
   "states": [
    "First tab",
    "Second tab",
    "Third tab",
    "Focus-visible",
    "Reduced motion"
   ],
   "related": [
    "breadcrumb-trail",
    "faq-accordion",
    "site-header-bar"
   ],
   "code": "<div class=\"lib-tab-demo\">\n  <div class=\"tablist\" role=\"tablist\" aria-label=\"Pattern views\">\n    <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"preview\" aria-selected=\"true\">Preview</button>\n    <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"code\" aria-selected=\"false\">Code</button>\n    <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"notes\" aria-selected=\"false\">Notes</button>\n  </div>\n  <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"preview\">A live specimen renders inside the panel, so switching views never reloads the page.</div>\n  <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"code\" hidden>Every recipe in this library is plain HTML you can copy into any template.</div>\n  <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"notes\" hidden>Each tab and panel pair shares one accessible name, assigned by the inspector when it opens.</div>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-tab-demo\">\n    <div class=\"tablist\" role=\"tablist\" aria-label=\"Pattern views\">\n      <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"preview\" aria-selected=\"true\" tabindex=\"-1\">Preview</button>\n      <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"code\" aria-selected=\"false\" tabindex=\"-1\">Code</button>\n      <button class=\"tab\" type=\"button\" role=\"tab\" data-tab=\"notes\" aria-selected=\"false\" tabindex=\"-1\">Notes</button>\n    </div>\n    <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"preview\" tabindex=\"-1\">A live specimen renders inside the panel, so switching views never reloads the page.</div>\n    <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"code\" tabindex=\"-1\" hidden>Every recipe in this library is plain HTML you can copy into any template.</div>\n    <div class=\"tab-panel\" role=\"tabpanel\" data-tab-panel=\"notes\" tabindex=\"-1\" hidden>Each tab and panel pair shares one accessible name, assigned by the inspector when it opens.</div>\n  </div>\n</div>"
  },
  {
   "id": "browser-frame",
   "number": "30",
   "name": "Browser frame",
   "family": "nav",
   "familyLabel": "Navigation & Chrome",
   "category": "navigation",
   "tags": [
    "chrome",
    "browser",
    "surfaces"
   ],
   "desc": "A light frame with dots and an address pill that turns any small mock into a product moment.",
   "when": "Use to present a real interface screenshot or mini layout; never wrap marketing copy in fake browser chrome to make it look technical.",
   "a11y": "The frame is presentational: dots and address are hidden from assistive tech, and the content inside remains real headings and text.",
   "source": "Local primitive in components.css; framed product-moment guidance from references/landing-page-blueprint.md and the hero patterns catalogued in research/refero.md.",
   "states": [
    "Default",
    "Compact",
    "Dark theme",
    "With caption"
   ],
   "related": [
    "site-header-bar",
    "tab-switcher",
    "footer-grid"
   ],
   "code": "<div class=\"browser-frame\">\n  <div class=\"browser-frame__bar\">\n    <span class=\"browser-frame__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n    <span class=\"browser-frame__address\">field-guide.local/library</span>\n  </div>\n  <div class=\"browser-frame__body\">\n    <div>\n      <p class=\"eyebrow\">Specimen 30</p>\n      <p class=\"lib-display lib-display--sm\">Hairline chrome, one clear action.</p>\n    </div>\n    <div class=\"lib-row\">\n      <span class=\"badge badge--success\">AA contrast</span>\n      <span class=\"badge badge--mono\">17 checks</span>\n    </div>\n  </div>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"browser-frame\">\n    <div class=\"browser-frame__bar\">\n      <span class=\"browser-frame__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n      <span class=\"browser-frame__address\">field-guide.local/library</span>\n    </div>\n    <div class=\"browser-frame__body\">\n      <div>\n        <p class=\"eyebrow\">Specimen 30</p>\n        <p class=\"lib-display lib-display--sm\">Hairline chrome, one clear action.</p>\n      </div>\n      <div class=\"lib-row\">\n        <span class=\"badge badge--success\">AA contrast</span>\n        <span class=\"badge badge--mono\">17 checks</span>\n      </div>\n    </div>\n  </div>\n</div>"
  },
  {
   "id": "footer-grid",
   "number": "31",
   "name": "Footer grid",
   "family": "nav",
   "familyLabel": "Navigation & Chrome",
   "category": "navigation",
   "tags": [
    "footer",
    "chrome",
    "navigation"
   ],
   "desc": "A four-column footer: brand note beside three short lists, closed by a quiet legal line.",
   "when": "Use at the end of every page; repeat the nav links here so the footer doubles as a sitemap.",
   "a11y": "Each column is headed by a real heading styled as a mono label, lists are real lists, and links keep visible hover and focus states.",
   "source": "Local footer primitive in components.css; link-group discipline follows references/component-taxonomy.md, structure compared across catalogued landing pages in research/refero.md.",
   "states": [
    "Four columns",
    "Stacked mobile",
    "Dark theme",
    "With legal row"
   ],
   "related": [
    "site-header-bar",
    "breadcrumb-trail",
    "section-header"
   ],
   "code": "<div class=\"lib-footer-demo\">\n  <div class=\"lib-footer-demo__brand\">\n    <span class=\"brand__mark\" aria-hidden=\"true\">DI</span>\n    <div><strong>Design Intelligence</strong><span>Editorial field manual</span></div>\n  </div>\n  <div class=\"lib-footer-demo__cols\">\n    <div><span class=\"mono\">Library</span><span>Patterns</span><span>Adopt</span></div>\n    <div><span class=\"mono\">System</span><span>Tokens</span><span>Motion</span></div>\n    <div><span class=\"mono\">Research</span><span>Styles</span><span>Sources</span></div>\n  </div>\n  <p class=\"lib-footer-demo__bottom mono\"><span>© 2026 Design Intelligence</span><span>Static · file:// ready</span></p>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-footer-demo\">\n    <div class=\"lib-footer-demo__brand\">\n      <span class=\"brand__mark\" aria-hidden=\"true\">DI</span>\n      <div><strong>Design Intelligence</strong><span>Editorial field manual</span></div>\n    </div>\n    <div class=\"lib-footer-demo__cols\">\n      <div><span class=\"mono\">Library</span><span>Patterns</span><span>Adopt</span></div>\n      <div><span class=\"mono\">System</span><span>Tokens</span><span>Motion</span></div>\n      <div><span class=\"mono\">Research</span><span>Styles</span><span>Sources</span></div>\n    </div>\n    <p class=\"lib-footer-demo__bottom mono\"><span>© 2026 Design Intelligence</span><span>Static · file:// ready</span></p>\n  </div>\n</div>"
  },
  {
   "id": "section-header",
   "number": "32",
   "name": "Section header",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "sections",
    "editorial"
   ],
   "desc": "The four-part section opener: eyebrow, one claim, one sentence of evidence, and room for a single action.",
   "when": "Use at the top of every major band; if the claim needs two sentences it is probably two sections.",
   "a11y": "The eyebrow is a paragraph rather than a heading so the outline stays h1 then h2; the claim is a real heading and the supporting sentence stays in normal size.",
   "source": "Local section furniture in components.css; eyebrow–claim–proof–action structure distilled from references/landing-page-blueprint.md and the section rhythm in research/refero.md.",
   "states": [
    "Left aligned",
    "Centered",
    "With action",
    "Inverse surface"
   ],
   "related": [
    "cta-panel",
    "feature-card",
    "empty-state"
   ],
   "code": "<div class=\"section-head\">\n  <p class=\"eyebrow\">Section anatomy</p>\n  <h2 class=\"section-head__title\">Eyebrow, claim, proof, action.</h2>\n  <p>Four parts, in that order. Anything that does not help a visitor believe the claim or take the next step is decoration.</p>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"section-head\">\n    <p class=\"eyebrow\">Section anatomy</p>\n    <h2 class=\"section-head__title\">Eyebrow, claim, proof, action.</h2>\n    <p>Four parts, in that order. Anything that does not help a visitor believe the claim or take the next step is decoration.</p>\n  </div>\n</div>"
  },
  {
   "id": "cta-panel",
   "number": "33",
   "name": "CTA panel",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "sections",
    "cta",
    "conversion"
   ],
   "desc": "A framed closing call-to-action with editorial corner ticks, one claim and a primary button.",
   "when": "Use once near the end of a page, after the proof; a second CTA panel on the same page competes with the first.",
   "a11y": "The panel is a section labelled by its heading; the corner ticks are decorative pseudo-elements and the button names the outcome rather than saying click here.",
   "source": "Local pattern in patterns.css; closing-section guidance from references/conversion-and-copy.md and the CTA blocks surveyed in research/refero.md.",
   "states": [
    "Default",
    "Highlight button",
    "Dark theme",
    "Compact"
   ],
   "related": [
    "section-header",
    "button-matrix",
    "pricing-card"
   ],
   "code": "<section class=\"cta-panel\">\n  <p class=\"eyebrow\">Ready when you are</p>\n  <h3 class=\"cta-panel__title\">Start with a direction, <span class=\"italic-accent\">not a blank page.</span></h3>\n  <p>Pick a style thesis, load the four stylesheets and ship the first section today.</p>\n  <div class=\"lib-row\">\n    <button class=\"btn btn--primary\" type=\"button\">Start a project <span aria-hidden=\"true\">→</span></button>\n    <button class=\"btn btn--ghost\" type=\"button\">Read the method</button>\n  </div>\n</section>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <section class=\"cta-panel\">\n    <p class=\"eyebrow\">Ready when you are</p>\n    <h3 class=\"cta-panel__title\">Start with a direction, <span class=\"italic-accent\">not a blank page.</span></h3>\n    <p>Pick a style thesis, load the four stylesheets and ship the first section today.</p>\n    <div class=\"lib-row\">\n      <button class=\"btn btn--primary\" type=\"button\" tabindex=\"-1\">Start a project <span aria-hidden=\"true\">→</span></button>\n      <button class=\"btn btn--ghost\" type=\"button\" tabindex=\"-1\">Read the method</button>\n    </div>\n  </section>\n</div>"
  },
  {
   "id": "pricing-card",
   "number": "34",
   "name": "Pricing card",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "sections",
    "pricing",
    "conversion"
   ],
   "desc": "A single plan column: plan name, price, three-line feature list and one button pinned to the bottom.",
   "when": "Use two or three plans side by side and let the featured plan earn emphasis from border and badge — never from a second accent colour.",
   "a11y": "Each plan is an article with a real heading, the price is plain text with its period spelled out, and the button label states which plan it selects.",
   "source": "Local pricing primitive in components.css; plan layout and featured-state rules from references/conversion-and-copy.md and the pricing sections catalogued in research/refero.md.",
   "states": [
    "Default",
    "Featured",
    "Monthly",
    "Yearly",
    "Dark theme"
   ],
   "related": [
    "glow-card",
    "cta-panel",
    "badge-set"
   ],
   "code": "<article class=\"card pricing-card pricing-card--featured lib-price\">\n  <div class=\"lib-price__top\">\n    <span class=\"card__eyebrow\">Studio</span>\n    <span class=\"badge badge--highlight\">Popular</span>\n  </div>\n  <h3 class=\"card__title\">For teams shipping weekly</h3>\n  <p class=\"card__text\">Unlimited projects, shared tokens and review tools.</p>\n  <div class=\"pricing-card__price\">$24 <small>per seat / month</small></div>\n  <ul>\n    <li>Unlimited projects</li>\n    <li>Shared design tokens</li>\n    <li>Review &amp; approval flows</li>\n  </ul>\n  <button class=\"btn btn--primary btn--block\" type=\"button\">Choose Studio</button>\n</article>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <article class=\"card pricing-card pricing-card--featured lib-price\">\n    <div class=\"lib-price__top\">\n      <span class=\"card__eyebrow\">Studio</span>\n      <span class=\"badge badge--highlight\">Popular</span>\n    </div>\n    <h3 class=\"card__title\">For teams shipping weekly</h3>\n    <p class=\"card__text\">Unlimited projects, shared tokens and review tools.</p>\n    <div class=\"pricing-card__price\">$24 <small>per seat / month</small></div>\n    <ul>\n      <li>Unlimited projects</li>\n      <li>Shared design tokens</li>\n      <li>Review &amp; approval flows</li>\n    </ul>\n    <button class=\"btn btn--primary btn--block\" type=\"button\" tabindex=\"-1\">Choose Studio</button>\n  </article>\n</div>"
  },
  {
   "id": "faq-accordion",
   "number": "35",
   "name": "FAQ accordion",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "faq",
    "disclosure",
    "sections"
   ],
   "desc": "Native details and summary rows that open one answer at a time without JavaScript.",
   "when": "Use for real objections people ask before acting; if the answer is longer than three sentences, link to a full doc instead.",
   "a11y": "Native details and summary give keyboard toggling and expanded state for free; the plus mark rotates on open and the answer stays ordinary text.",
   "source": "Local FAQ primitive in components.css built on native details; disclosure guidance from references/component-taxonomy.md and FAQ blocks catalogued in research/refero.md.",
   "states": [
    "Collapsed",
    "Open",
    "Hover",
    "Focus-visible",
    "Print expanded"
   ],
   "related": [
    "tab-switcher",
    "section-header",
    "empty-state"
   ],
   "code": "<div class=\"faq lib-faq\">\n  <details open>\n    <summary>Can I use this system in any framework?</summary>\n    <p>Yes. Tokens and primitives are plain CSS and the motion helpers are dependency-free JavaScript, so they drop into any template.</p>\n  </details>\n  <details>\n    <summary>Why not install every component library?</summary>\n    <p>Pick one primary registry per surface and copy only the patterns that fit the chosen direction.</p>\n  </details>\n  <details>\n    <summary>What about reduced motion?</summary>\n    <p>Every helper checks prefers-reduced-motion and content stays visible without JavaScript.</p>\n  </details>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"faq lib-faq\">\n    <details open>\n      <summary tabindex=\"-1\">Can I use this system in any framework?</summary>\n      <p>Yes. Tokens and primitives are plain CSS and the motion helpers are dependency-free JavaScript, so they drop into any template.</p>\n    </details>\n    <details>\n      <summary tabindex=\"-1\">Why not install every component library?</summary>\n      <p>Pick one primary registry per surface and copy only the patterns that fit the chosen direction.</p>\n    </details>\n    <details>\n      <summary tabindex=\"-1\">What about reduced motion?</summary>\n      <p>Every helper checks prefers-reduced-motion and content stays visible without JavaScript.</p>\n    </details>\n  </div>\n</div>"
  },
  {
   "id": "logo-row",
   "number": "36",
   "name": "Logo row",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "social-proof",
    "sections"
   ],
   "desc": "A quiet row of wordmarks that shows who trusts the work without stealing attention from the claim above.",
   "when": "Use real customers or collaborators only; when there are none yet, remove the row rather than inventing names.",
   "a11y": "Wordmarks are real text rather than images, so they scale with zoom and read aloud; the row is a list with an accessible label when it carries meaning.",
   "source": "Local primitive in components.css; social-proof placement from references/landing-page-blueprint.md, wordmark restraint from references/visual-foundations.md.",
   "states": [
    "Full colour",
    "Muted",
    "Wrapped mobile",
    "Dark theme"
   ],
   "related": [
    "testimonial-card",
    "stat-figure",
    "quote-card"
   ],
   "code": "<div class=\"logo-row lib-logo-row\">\n  <span>Harborline</span>\n  <span>Quill &amp; Co</span>\n  <span>Fieldmark</span>\n  <span>Papertrail</span>\n</div>\n<p class=\"lib-note\">Fictional studios · swap for real collaborators</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"logo-row lib-logo-row\">\n    <span>Harborline</span>\n    <span>Quill &amp; Co</span>\n    <span>Fieldmark</span>\n    <span>Papertrail</span>\n  </div>\n  <p class=\"lib-note\">Fictional studios · swap for real collaborators</p>\n</div>"
  },
  {
   "id": "testimonial-card",
   "number": "37",
   "name": "Testimonial card",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "testimonials",
    "quotes",
    "social-proof"
   ],
   "desc": "A short serif testimonial with an initials avatar, name and role, framed as a card.",
   "when": "Use one strong quote beside a result or plan; attribute it to a named person and keep it short enough to read at a glance.",
   "a11y": "A figure with blockquote for the words and figcaption for the speaker keeps the attribution attached; initials are decorative behind aria-hidden.",
   "source": "Local quote primitive in components.css paired with the card surface; testimonial structure compared across catalogued landing pages in research/refero.md.",
   "states": [
    "Default",
    "Compact",
    "Dark theme",
    "Without avatar"
   ],
   "related": [
    "quote-card",
    "avatar-stack",
    "logo-row"
   ],
   "code": "<figure class=\"card quote lib-split-quote\">\n  <blockquote>“We stopped arguing about button shades and started shipping. The tokens did the arguing for us.”</blockquote>\n  <figcaption>\n    <span class=\"avatar avatar--sm\" aria-hidden=\"true\">MR</span>\n    <span><strong>Mara Reyes</strong><br>Design lead, Fieldmark</span>\n  </figcaption>\n</figure>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <figure class=\"card quote lib-split-quote\">\n    <blockquote>“We stopped arguing about button shades and started shipping. The tokens did the arguing for us.”</blockquote>\n    <figcaption>\n      <span class=\"avatar avatar--sm\" aria-hidden=\"true\">MR</span>\n      <span><strong>Mara Reyes</strong><br>Design lead, Fieldmark</span>\n    </figcaption>\n  </figure>\n</div>"
  },
  {
   "id": "empty-state",
   "number": "38",
   "name": "Empty state",
   "family": "marketing",
   "familyLabel": "Marketing & Sections",
   "category": "sections",
   "tags": [
    "marketing",
    "sections",
    "empty-state",
    "feedback"
   ],
   "desc": "A friendly dead end: a mark, one plain sentence about what happened and the single action that fixes it.",
   "when": "Use whenever a list, search or filter can return nothing; name the query or filter that caused it and offer one clear next step.",
   "a11y": "The heading names the situation in words, the action is a real button or link, and the mark is aria-hidden decoration.",
   "source": "Empty-state primitive in patterns.css; empty, loading and error trio guidance from references/accessibility-performance.md and the library filter shell in library/library.css.",
   "states": [
    "No results",
    "First run",
    "Error",
    "Cleared"
   ],
   "related": [
    "notice-banner",
    "skeleton-loader",
    "search-input"
   ],
   "code": "<div class=\"empty-state\">\n  <span class=\"empty-state__mark\" aria-hidden=\"true\">∅</span>\n  <h3 class=\"empty-state__title\">No pattern matches “pricing table”</h3>\n  <p>Try a shorter word, a single trait, or clear the filters to see every pattern again.</p>\n  <button class=\"btn btn--secondary btn--sm\" type=\"button\">Clear filters</button>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"empty-state\">\n    <span class=\"empty-state__mark\" aria-hidden=\"true\">∅</span>\n    <h3 class=\"empty-state__title\">No pattern matches “pricing table”</h3>\n    <p>Try a shorter word, a single trait, or clear the filters to see every pattern again.</p>\n    <button class=\"btn btn--secondary btn--sm\" type=\"button\" tabindex=\"-1\">Clear filters</button>\n  </div>\n</div>"
  },
  {
   "id": "prompt-composer",
   "number": "39",
   "name": "Prompt composer",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "composer",
    "inputs"
   ],
   "desc": "The agent's steering wheel: growing textarea, tool row and a send button that becomes stop while streaming.",
   "when": "Use as the single entry point for agent work; keep tools low-left and never hide where the prompt will be sent.",
   "a11y": "The textarea has an accessible name, the send button swaps its aria-label between Send prompt and Stop generating, and the status line reports the streaming state in words.",
   "source": "Local agent pattern in components.css with streaming state in patterns.css; composer anatomy distilled from Kokonut UI Pro and HeroUI Pro (research/kokonut-ui-pro.md, research/heroui.md).",
   "states": [
    "Empty",
    "Typing",
    "With text",
    "Streaming",
    "Stopped",
    "Error"
   ],
   "related": [
    "suggestion-chips",
    "streaming-reply",
    "busy-button"
   ],
   "code": "<form class=\"prompt-composer lib-composer\" data-composer-form>\n  <textarea class=\"prompt-composer__input\" rows=\"2\" placeholder=\"Ask the agent to research, build or edit…\" aria-label=\"Prompt the agent\">Turn our research notes into a launch page outline.</textarea>\n  <div class=\"prompt-composer__toolbar\">\n    <div class=\"prompt-composer__tools\">\n      <button class=\"icon-btn\" type=\"button\" aria-label=\"Attach file\" title=\"Attach file\">＋</button>\n      <button class=\"chip\" type=\"button\">Research <span aria-hidden=\"true\">⌄</span></button>\n    </div>\n    <button class=\"prompt-composer__send\" type=\"submit\" data-composer-send aria-label=\"Send prompt\" title=\"Send prompt\">\n      <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 13V3M3.5 7.5 8 3l4.5 4.5\"/></svg>\n    </button>\n  </div>\n</form>\n<p class=\"hint\" data-composer-status>Enter to send · Shift+Enter for a new line</p>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <form class=\"prompt-composer lib-composer\" data-composer-form>\n    <textarea class=\"prompt-composer__input\" rows=\"2\" placeholder=\"Ask the agent to research, build or edit…\" aria-label=\"Prompt the agent\" tabindex=\"-1\">Turn our research notes into a launch page outline.</textarea>\n    <div class=\"prompt-composer__toolbar\">\n      <div class=\"prompt-composer__tools\">\n        <button class=\"icon-btn\" type=\"button\" aria-label=\"Attach file\" title=\"Attach file\" tabindex=\"-1\">＋</button>\n        <button class=\"chip\" type=\"button\" tabindex=\"-1\">Research <span aria-hidden=\"true\">⌄</span></button>\n      </div>\n      <button class=\"prompt-composer__send\" type=\"submit\" data-composer-send aria-label=\"Send prompt\" title=\"Send prompt\" tabindex=\"-1\">\n        <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 13V3M3.5 7.5 8 3l4.5 4.5\"/></svg>\n      </button>\n    </div>\n  </form>\n  <p class=\"hint\" data-composer-status>Enter to send · Shift+Enter for a new line</p>\n</div>"
  },
  {
   "id": "suggestion-chips",
   "number": "40",
   "name": "Suggestion chips",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "composer"
   ],
   "desc": "Starter prompts offered as tappable chips so an empty composer never stays empty for long.",
   "when": "Use three to five concrete tasks that show what the agent is good at; rewrite them as the conversation moves on.",
   "a11y": "Each chip is a real button with its full prompt as the label; the arrow glyph is decorative and the row wraps instead of scrolling horizontally.",
   "source": "Prompt suggestion chips observed across HeroUI Pro and Kokonut UI Pro composers (research/heroui.md, research/kokonut-ui-pro.md), styled with the local .chip primitive in components.css.",
   "states": [
    "Default",
    "Hover",
    "Focus-visible",
    "Active",
    "Disabled"
   ],
   "related": [
    "prompt-composer",
    "toggle-chips",
    "chat-thread"
   ],
   "code": "<div class=\"suggestion-chips lib-chips\">\n  <button class=\"chip\" type=\"button\">↗ Outline a launch page</button>\n  <button class=\"chip\" type=\"button\">↗ Audit accessibility</button>\n  <button class=\"chip\" type=\"button\">↗ Compare pricing layouts</button>\n</div>\n<p class=\"lib-note\">Each chip is a complete request · wraps, never scrolls</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"suggestion-chips lib-chips\">\n    <button class=\"chip\" type=\"button\" tabindex=\"-1\">↗ Outline a launch page</button>\n    <button class=\"chip\" type=\"button\" tabindex=\"-1\">↗ Audit accessibility</button>\n    <button class=\"chip\" type=\"button\" tabindex=\"-1\">↗ Compare pricing layouts</button>\n  </div>\n  <p class=\"lib-note\">Each chip is a complete request · wraps, never scrolls</p>\n</div>"
  },
  {
   "id": "chat-thread",
   "number": "41",
   "name": "Chat thread",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "streaming"
   ],
   "desc": "A conversation layout with user messages right-aligned and agent replies beside an avatar and metadata.",
   "when": "Use when the conversation itself is the deliverable; when the agent is editing an artifact, put the artifact first and keep the thread in a side panel.",
   "a11y": "Messages are grouped in the DOM in speaking order; speaker names are visible text in the metadata row, so the thread reads correctly without colour or avatars.",
   "source": "Thread layout informed by Fragments UI and the local agent primitives in components.css; research notes in research/fragments-ui.md and references/agent-ai-ui-patterns.md.",
   "states": [
    "User turn",
    "Agent turn",
    "With metadata",
    "Long reply",
    "Streaming"
   ],
   "related": [
    "streaming-reply",
    "source-citations",
    "prompt-composer"
   ],
   "code": "<div class=\"chat-thread lib-thread\">\n  <div class=\"message message--user\">\n    <div class=\"message__body\"><p>What should the launch page lead with?</p></div>\n    <span class=\"avatar lib-avatar--ink\" aria-hidden=\"true\">You</span>\n  </div>\n  <div class=\"message\">\n    <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n    <div class=\"message__body\">\n      <div class=\"message__meta\"><span>Design agent</span><span>·</span><span>2 sources</span></div>\n      <p>Lead with the outcome the visitor is trying to reach, then prove it with the product itself.</p>\n      <p>Pair the headline with one concrete product moment, not a carousel.</p>\n    </div>\n  </div>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"chat-thread lib-thread\">\n    <div class=\"message message--user\">\n      <div class=\"message__body\"><p>What should the launch page lead with?</p></div>\n      <span class=\"avatar lib-avatar--ink\" aria-hidden=\"true\">You</span>\n    </div>\n    <div class=\"message\">\n      <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n      <div class=\"message__body\">\n        <div class=\"message__meta\"><span>Design agent</span><span>·</span><span>2 sources</span></div>\n        <p>Lead with the outcome the visitor is trying to reach, then prove it with the product itself.</p>\n        <p>Pair the headline with one concrete product moment, not a carousel.</p>\n      </div>\n    </div>\n  </div>\n</div>"
  },
  {
   "id": "streaming-reply",
   "number": "42",
   "name": "Streaming reply",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "streaming",
    "status"
   ],
   "desc": "A reply that arrives token by token, marked by a blinking caret and a live status dot in its metadata.",
   "when": "Use while an answer is still arriving; keep partial text readable and never clear it if the stream is interrupted.",
   "a11y": "A text caret is aria-hidden decoration; the metadata names the state in words and the stream is announced through a status region rather than by moving focus.",
   "source": "Streaming caret and partial-message pattern from Fragments UI and HeroUI Pro (research/fragments-ui.md, research/heroui.md), implemented in components.css with reduced-motion handling.",
   "states": [
    "Streaming",
    "Paused",
    "Complete",
    "Interrupted",
    "Reduced motion"
   ],
   "related": [
    "chat-thread",
    "prompt-composer",
    "thinking-indicator"
   ],
   "code": "<div class=\"chat-thread lib-thread\">\n  <div class=\"message\">\n    <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n    <div class=\"message__body\">\n      <div class=\"message__meta\"><span>Design agent</span><span>·</span><span>Streaming</span><span class=\"status-dot status-dot--live lib-dot--success\" aria-hidden=\"true\"></span></div>\n      <p>The hero should name the job in plain language before introducing a single feature. Pair it with one concrete product moment<span class=\"stream-caret\" aria-hidden=\"true\"></span></p>\n    </div>\n  </div>\n</div>\n<p class=\"lib-note\">Partial text stays readable · caret marks where tokens arrive</p>",
   "preview": "<div class=\"lib-preview lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"chat-thread lib-thread\">\n    <div class=\"message\">\n      <span class=\"avatar lib-avatar--ai\" aria-hidden=\"true\">AI</span>\n      <div class=\"message__body\">\n        <div class=\"message__meta\"><span>Design agent</span><span>·</span><span>Streaming</span><span class=\"status-dot status-dot--live lib-dot--success\" aria-hidden=\"true\"></span></div>\n        <p>The hero should name the job in plain language before introducing a single feature. Pair it with one concrete product moment<span class=\"stream-caret\" aria-hidden=\"true\"></span></p>\n      </div>\n    </div>\n  </div>\n  <p class=\"lib-note\">Partial text stays readable · caret marks where tokens arrive</p>\n</div>"
  },
  {
   "id": "thinking-indicator",
   "number": "43",
   "name": "Thinking indicator",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "status",
    "feedback"
   ],
   "desc": "A small status pill with three animated dots that says in words what the agent is doing right now.",
   "when": "Use for the quiet gaps between tool calls; replace it with a run-step list as soon as there are distinct steps to report.",
   "a11y": "The pill uses role=status so assistive tech hears the activity text when it changes; the bouncing dots are aria-hidden and freeze under reduced motion.",
   "source": "Thinking indicator pattern compared across HeroUI Pro and Fragments UI (research/heroui.md, research/fragments-ui.md) and catalogued in references/agent-ai-ui-patterns.md.",
   "states": [
    "Thinking",
    "Longer wait",
    "Reduced motion",
    "Dark theme"
   ],
   "related": [
    "streaming-reply",
    "skeleton-loader",
    "agent-run-steps"
   ],
   "code": "<div class=\"thinking\" role=\"status\">\n  <span class=\"thinking__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n  <span>Checking three landing-page references</span>\n</div>\n<div class=\"thinking\" role=\"status\">\n  <span class=\"thinking__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n  <span>Drafting section hierarchy</span>\n</div>\n<p class=\"lib-note\">Words name the task · dots only decorate</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"thinking\" role=\"status\">\n    <span class=\"thinking__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n    <span>Checking three landing-page references</span>\n  </div>\n  <div class=\"thinking\" role=\"status\">\n    <span class=\"thinking__dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n    <span>Drafting section hierarchy</span>\n  </div>\n  <p class=\"lib-note\">Words name the task · dots only decorate</p>\n</div>"
  },
  {
   "id": "tool-call",
   "number": "44",
   "name": "Tool call",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "tooling",
    "disclosure"
   ],
   "desc": "A collapsible row for one tool call, with the tool name, its target and the output behind a native details toggle.",
   "when": "Use for every side-effecting or inspectable step; keep summaries one line and collapse long output by default.",
   "a11y": "Built on native details and summary, so expanded state and keyboard toggling work without scripting; the status dot always sits beside the tool name.",
   "source": "Tool-call disclosure pattern from Kokonut UI Pro and HeroUI Pro (research/kokonut-ui-pro.md, research/heroui.md); rules for showing agent work in references/agent-ai-ui-patterns.md.",
   "states": [
    "Collapsed",
    "Open",
    "Running",
    "Complete",
    "Failed"
   ],
   "related": [
    "agent-run-steps",
    "approval-card",
    "source-citations"
   ],
   "code": "<details class=\"tool-call\" open>\n  <summary><span class=\"status-dot lib-dot--success\" aria-hidden=\"true\"></span> read_file · references/landing-page-blueprint.md</summary>\n  <div class=\"tool-call__body\">Loaded 14 sections, 6 quality gates and 3 narrative variants.</div>\n</details>\n<details class=\"tool-call\">\n  <summary><span class=\"status-dot lib-dot--muted\" aria-hidden=\"true\"></span> search_web · editorial pricing table patterns</summary>\n  <div class=\"tool-call__body\">3 sources matched · 0 fetched yet.</div>\n</details>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <details class=\"tool-call\" open>\n    <summary tabindex=\"-1\"><span class=\"status-dot lib-dot--success\" aria-hidden=\"true\"></span> read_file · references/landing-page-blueprint.md</summary>\n    <div class=\"tool-call__body\">Loaded 14 sections, 6 quality gates and 3 narrative variants.</div>\n  </details>\n  <details class=\"tool-call\">\n    <summary tabindex=\"-1\"><span class=\"status-dot lib-dot--muted\" aria-hidden=\"true\"></span> search_web · editorial pricing table patterns</summary>\n    <div class=\"tool-call__body\">3 sources matched · 0 fetched yet.</div>\n  </details>\n</div>"
  },
  {
   "id": "source-citations",
   "number": "45",
   "name": "Source citations",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "sources"
   ],
   "desc": "Compact source pills under an answer that link back to the exact file or page a claim came from.",
   "when": "Use whenever an answer draws on research; cite the specific file rather than the whole library so the claim can be checked.",
   "a11y": "The list is labelled Sources, each link has a visible destination name that truncates with an ellipsis, and external jumps are marked with an arrow glyph.",
   "source": "Citation pills observed in HeroUI Pro and Fragments UI answers (research/heroui.md, research/fragments-ui.md) and recommended in references/agent-ai-ui-patterns.md.",
   "states": [
    "One source",
    "Three sources",
    "Overflow ellipsis",
    "Focus-visible"
   ],
   "related": [
    "chat-thread",
    "tool-call",
    "streaming-reply"
   ],
   "code": "<div class=\"source-list\" aria-label=\"Sources\">\n  <a class=\"source-pill\" href=\"#\"><span aria-hidden=\"true\">↗</span><span>References · landing blueprint</span></a>\n  <a class=\"source-pill\" href=\"#\"><span aria-hidden=\"true\">↗</span><span>Research · Refero style atlas</span></a>\n  <a class=\"source-pill\" href=\"#\"><span aria-hidden=\"true\">↗</span><span>Dossier · HeroUI Pro</span></a>\n</div>\n<p class=\"lib-note\">Each pill names its file · long titles truncate</p>",
   "preview": "<div class=\"lib-preview lib-preview--center lib-stack-3\" data-preview aria-hidden=\"true\">\n  <div class=\"source-list\" aria-label=\"Sources\">\n    <a class=\"source-pill\" href=\"#\" tabindex=\"-1\"><span aria-hidden=\"true\">↗</span><span>References · landing blueprint</span></a>\n    <a class=\"source-pill\" href=\"#\" tabindex=\"-1\"><span aria-hidden=\"true\">↗</span><span>Research · Refero style atlas</span></a>\n    <a class=\"source-pill\" href=\"#\" tabindex=\"-1\"><span aria-hidden=\"true\">↗</span><span>Dossier · HeroUI Pro</span></a>\n  </div>\n  <p class=\"lib-note\">Each pill names its file · long titles truncate</p>\n</div>"
  },
  {
   "id": "approval-card",
   "number": "46",
   "name": "Approval card",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "approval",
    "tooling"
   ],
   "desc": "A permission prompt for side effects: what will happen, who will see it, and three explicit decisions.",
   "when": "Use before any action that publishes, sends, deletes or spends; name the consequence in the detail line, not in a tooltip.",
   "a11y": "The card names the consequence in text, every decision is a labelled button, and the result is written to a status region instead of only changing colour.",
   "source": "Approval-card pattern extracted from Kokonut UI Pro human-in-the-loop flows (research/kokonut-ui-pro.md) and framed by references/agent-ai-ui-patterns.md.",
   "states": [
    "Pending",
    "Approve",
    "Edit requested",
    "Deny",
    "Expired"
   ],
   "related": [
    "tool-call",
    "agent-run-steps",
    "notice-banner"
   ],
   "code": "<div class=\"approval-card lib-approval\">\n  <div class=\"approval-card__head\">\n    <span class=\"badge badge--warning\" aria-hidden=\"true\">!</span>\n    <div>\n      <div class=\"approval-card__title\">Publish outline to shared workspace?</div>\n      <div class=\"approval-card__detail\">This will create a new document visible to 12 teammates.</div>\n    </div>\n  </div>\n  <div class=\"approval-card__actions\">\n    <button class=\"btn btn--primary btn--sm\" type=\"button\" data-approval-action=\"approve\">Approve publish</button>\n    <button class=\"btn btn--secondary btn--sm\" type=\"button\" data-approval-action=\"edit\">Edit first</button>\n    <button class=\"btn btn--ghost btn--sm\" type=\"button\" data-approval-action=\"deny\">Deny</button>\n  </div>\n  <p class=\"hint lib-approval__status\" role=\"status\" data-approval-status></p>\n</div>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <div class=\"approval-card lib-approval\">\n    <div class=\"approval-card__head\">\n      <span class=\"badge badge--warning\" aria-hidden=\"true\">!</span>\n      <div>\n        <div class=\"approval-card__title\">Publish outline to shared workspace?</div>\n        <div class=\"approval-card__detail\">This will create a new document visible to 12 teammates.</div>\n      </div>\n    </div>\n    <div class=\"approval-card__actions\">\n      <button class=\"btn btn--primary btn--sm\" type=\"button\" data-approval-action=\"approve\" tabindex=\"-1\">Approve publish</button>\n      <button class=\"btn btn--secondary btn--sm\" type=\"button\" data-approval-action=\"edit\" tabindex=\"-1\">Edit first</button>\n      <button class=\"btn btn--ghost btn--sm\" type=\"button\" data-approval-action=\"deny\" tabindex=\"-1\">Deny</button>\n    </div>\n    <p class=\"hint lib-approval__status\" role=\"status\" data-approval-status></p>\n  </div>\n</div>"
  },
  {
   "id": "agent-run-steps",
   "number": "47",
   "name": "Agent run steps",
   "family": "agent",
   "familyLabel": "Agent & AI",
   "category": "ai",
   "tags": [
    "agent",
    "ai",
    "status",
    "progress",
    "tooling"
   ],
   "desc": "An ordered trace of an agent run: done steps ticked, the active step ringed, queued steps muted.",
   "when": "Use for multi-step runs that outlast a single reply; keep labels in plain verbs and show elapsed time only when it helps.",
   "a11y": "An ordered list carries the sequence; state is shown by marker shape and text note as well as tone, and the active step is described in words.",
   "source": "Run-step trace pattern from Kokonut UI Pro (research/kokonut-ui-pro.md), rebuilt on the local run-steps primitive in components.css and documented in references/agent-ai-ui-patterns.md.",
   "states": [
    "Queued",
    "Active",
    "Done",
    "Failed",
    "Cancelled"
   ],
   "related": [
    "tool-call",
    "approval-card",
    "thinking-indicator"
   ],
   "code": "<ol class=\"run-steps lib-run\">\n  <li class=\"run-step\" data-state=\"done\">\n    <span class=\"run-step__marker\" aria-hidden=\"true\">✓</span>\n    <div><div class=\"run-step__label\">Read 18 research notes</div><div class=\"run-step__note\">4 site docs · 14 references</div></div>\n    <time>1.2s</time>\n  </li>\n  <li class=\"run-step\" data-state=\"done\">\n    <span class=\"run-step__marker\" aria-hidden=\"true\">✓</span>\n    <div><div class=\"run-step__label\">Cluster component patterns</div><div class=\"run-step__note\">Selected 8 landing sections</div></div>\n    <time>2.8s</time>\n  </li>\n  <li class=\"run-step\" data-state=\"active\">\n    <span class=\"run-step__marker\" aria-hidden=\"true\">●</span>\n    <div><div class=\"run-step__label\">Draft page outline</div><div class=\"run-step__note\">Writing section hierarchy…</div></div>\n    <time>now</time>\n  </li>\n  <li class=\"run-step\">\n    <span class=\"run-step__marker\" aria-hidden=\"true\">4</span>\n    <div><div class=\"run-step__label\">Run the integrity audit</div><div class=\"run-step__note\">Queued · 17 checks</div></div>\n    <time>—</time>\n  </li>\n</ol>",
   "preview": "<div class=\"lib-preview\" data-preview aria-hidden=\"true\">\n  <ol class=\"run-steps lib-run\">\n    <li class=\"run-step\" data-state=\"done\">\n      <span class=\"run-step__marker\" aria-hidden=\"true\">✓</span>\n      <div><div class=\"run-step__label\">Read 18 research notes</div><div class=\"run-step__note\">4 site docs · 14 references</div></div>\n      <time>1.2s</time>\n    </li>\n    <li class=\"run-step\" data-state=\"done\">\n      <span class=\"run-step__marker\" aria-hidden=\"true\">✓</span>\n      <div><div class=\"run-step__label\">Cluster component patterns</div><div class=\"run-step__note\">Selected 8 landing sections</div></div>\n      <time>2.8s</time>\n    </li>\n    <li class=\"run-step\" data-state=\"active\">\n      <span class=\"run-step__marker\" aria-hidden=\"true\">●</span>\n      <div><div class=\"run-step__label\">Draft page outline</div><div class=\"run-step__note\">Writing section hierarchy…</div></div>\n      <time>now</time>\n    </li>\n    <li class=\"run-step\">\n      <span class=\"run-step__marker\" aria-hidden=\"true\">4</span>\n      <div><div class=\"run-step__label\">Run the integrity audit</div><div class=\"run-step__note\">Queued · 17 checks</div></div>\n      <time>—</time>\n    </li>\n  </ol>\n</div>"
  },
  {
   "id": "reveal-list",
   "number": "48",
   "name": "Reveal list",
   "family": "motion",
   "familyLabel": "Motion & Media",
   "category": "animations",
   "tags": [
    "motion",
    "reveal",
    "loading"
   ],
   "desc": "A short list whose rows rise in sequence with a 110ms stagger, explaining the order they belong in.",
   "when": "Use on three or four rows of one block; stagger only what reads top to bottom and never hide content behind the animation.",
   "a11y": "Content is in the DOM and fully visible before animation runs; under prefers-reduced-motion the rise is removed so rows simply appear.",
   "source": "Staggered reveal pattern from React Bits and Aceternity UI (research/react-bits.md, research/aceternity-ui.md); timing and distances follow references/motion-cookbook.md.",
   "states": [
    "Default",
    "Staggered",
    "Reduced motion",
    "No JavaScript",
    "Replayed"
   ],
   "related": [
    "count-up-figure",
    "rotating-headline",
    "marquee-ticker"
   ],
   "code": "<div class=\"lib-reveal-demo\">\n  <div class=\"lib-reveal-card\"><span class=\"mono\">01 · 0ms</span><strong>Read the brief</strong></div>\n  <div class=\"lib-reveal-card\"><span class=\"mono\">02 · 110ms</span><strong>Pick the direction</strong></div>\n  <div class=\"lib-reveal-card\"><span class=\"mono\">03 · 220ms</span><strong>Build the page</strong></div>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-reveal-demo\">\n    <div class=\"lib-reveal-card\"><span class=\"mono\">01 · 0ms</span><strong>Read the brief</strong></div>\n    <div class=\"lib-reveal-card\"><span class=\"mono\">02 · 110ms</span><strong>Pick the direction</strong></div>\n    <div class=\"lib-reveal-card\"><span class=\"mono\">03 · 220ms</span><strong>Build the page</strong></div>\n  </div>\n</div>"
  },
  {
   "id": "count-up-figure",
   "number": "49",
   "name": "Count-up figure",
   "family": "motion",
   "familyLabel": "Motion & Media",
   "category": "animations",
   "tags": [
    "motion",
    "count-up",
    "data"
   ],
   "desc": "A statistic that counts from zero to its real value once it scrolls into view.",
   "when": "Use for two or three large evidence figures in a band; the number must already be true in the markup before any script runs.",
   "a11y": "The final value is written in the HTML, so it is true with JavaScript off; reduced motion and missing IntersectionObserver jump straight to the final number.",
   "source": "Count-up behaviour from React Bits and the Motion library (research/react-bits.md, research/motion.md), implemented as DesignMotion.initCountUp in motion.js.",
   "states": [
    "Idle",
    "Counting",
    "Final",
    "Reduced motion",
    "No JavaScript"
   ],
   "related": [
    "stat-figure",
    "sparkline-chart",
    "reveal-list"
   ],
   "code": "<div class=\"lib-count-grid\">\n  <div class=\"stat\">\n    <span class=\"stat__value\"><span data-count-to=\"1201\" data-duration=\"1100\">1,201</span></span>\n    <span class=\"stat__label\">Site styles</span>\n  </div>\n  <div class=\"stat\">\n    <span class=\"stat__value\"><span data-count-to=\"1542\" data-duration=\"1200\">1,542</span></span>\n    <span class=\"stat__label\">Font families</span>\n  </div>\n</div>\n<p class=\"lib-note\">Counts once on scroll into view · final value stays</p>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"lib-count-grid\">\n    <div class=\"stat\">\n      <span class=\"stat__value\"><span data-count-to=\"1201\" data-duration=\"1100\">1,201</span></span>\n      <span class=\"stat__label\">Site styles</span>\n    </div>\n    <div class=\"stat\">\n      <span class=\"stat__value\"><span data-count-to=\"1542\" data-duration=\"1200\">1,542</span></span>\n      <span class=\"stat__label\">Font families</span>\n    </div>\n  </div>\n  <p class=\"lib-note\">Counts once on scroll into view · final value stays</p>\n</div>"
  },
  {
   "id": "rotating-headline",
   "number": "50",
   "name": "Rotating headline",
   "family": "motion",
   "familyLabel": "Motion & Media",
   "category": "animations",
   "tags": [
    "motion",
    "ambient",
    "editorial"
   ],
   "desc": "A headline that cycles one word at a time, resting long enough to be read between swaps.",
   "when": "Use for one phrase in a hero or section opener when the alternatives are genuinely useful; keep each word short and the line readable without motion.",
   "a11y": "All three words are real text in the DOM; under reduced motion the loop stops and the first word stays visible, so the sentence still reads.",
   "source": "Rotating text pattern from React Bits and Aceternity UI (research/react-bits.md, research/aceternity-ui.md), rebuilt as .rotator in patterns.css with a nine-second loop.",
   "states": [
    "Word one",
    "Word two",
    "Word three",
    "Reduced motion",
    "No JavaScript"
   ],
   "related": [
    "reveal-list",
    "marquee-ticker",
    "section-header"
   ],
   "code": "<p class=\"lib-rotator-line\">A launch page that <span class=\"rotator\"><span class=\"rotator__word\">explains</span><span class=\"rotator__word\">proves</span><span class=\"rotator__word\">converts</span></span> itself.</p>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <p class=\"lib-rotator-line\">A launch page that <span class=\"rotator\"><span class=\"rotator__word\">explains</span><span class=\"rotator__word\">proves</span><span class=\"rotator__word\">converts</span></span> itself.</p>\n</div>"
  },
  {
   "id": "marquee-ticker",
   "number": "51",
   "name": "Marquee ticker",
   "family": "motion",
   "familyLabel": "Motion & Media",
   "category": "animations",
   "tags": [
    "motion",
    "ambient",
    "marquee"
   ],
   "desc": "A seamless looping ticker for traits, tools or names, paused on hover and focus.",
   "when": "Use for short labels that are interesting but not essential; anything a visitor must read should sit still in a normal row.",
   "a11y": "The second loop is duplicated with aria-hidden so each label is announced once; hover and focus pause it, and reduced motion turns it into a wrapped static list.",
   "source": "Infinite marquee pattern from React Bits and Aceternity UI (research/react-bits.md, research/aceternity-ui.md), implemented in patterns.css with a duplicated aria-hidden group.",
   "states": [
    "Running",
    "Hover paused",
    "Focus paused",
    "Reduced motion"
   ],
   "related": [
    "rotating-headline",
    "reveal-list",
    "logo-row"
   ],
   "code": "<div class=\"marquee\">\n  <div class=\"marquee__track\">\n    <ul class=\"marquee__group\">\n      <li>Tokens before pixels</li>\n      <li>States in both themes</li>\n      <li>Content first</li>\n      <li>Motion explains</li>\n    </ul>\n    <ul class=\"marquee__group\" aria-hidden=\"true\">\n      <li>Tokens before pixels</li>\n      <li>States in both themes</li>\n      <li>Content first</li>\n      <li>Motion explains</li>\n    </ul>\n  </div>\n</div>\n<p class=\"lib-note\">Pauses on hover and focus · static wrap under reduced motion</p>",
   "preview": "<div class=\"lib-preview lib-marquee-demo\" data-preview aria-hidden=\"true\">\n  <div class=\"marquee\">\n    <div class=\"marquee__track\">\n      <ul class=\"marquee__group\">\n        <li>Tokens before pixels</li>\n        <li>States in both themes</li>\n        <li>Content first</li>\n        <li>Motion explains</li>\n      </ul>\n      <ul class=\"marquee__group\" aria-hidden=\"true\">\n        <li>Tokens before pixels</li>\n        <li>States in both themes</li>\n        <li>Content first</li>\n        <li>Motion explains</li>\n      </ul>\n    </div>\n  </div>\n  <p class=\"lib-note\">Pauses on hover and focus · static wrap under reduced motion</p>\n</div>"
  },
  {
   "id": "field-plate",
   "number": "52",
   "name": "Field plate",
   "family": "motion",
   "familyLabel": "Motion & Media",
   "category": "animations",
   "tags": [
    "motion",
    "shader",
    "ambient"
   ],
   "desc": "A static poster for an orbit-field shader: radial grid, drifting orb and a mono caption, drawn in CSS alone.",
   "when": "Use in the place of a WebGL background when the page should stay light; one plate per band is enough.",
   "a11y": "Every layer is decorative background or hidden from assistive tech; the caption is real text and the slow orb drift stops under reduced motion.",
   "source": "Orbit-field study from Shaders (research/shaders.md) distilled into token-only gradients in patterns.css; shader budgeting rules in references/shader-backgrounds.md.",
   "states": [
    "Default",
    "Dark theme",
    "Reduced motion",
    "With caption",
    "No WebGL"
   ],
   "related": [
    "grain-surface",
    "marquee-ticker",
    "rotating-headline"
   ],
   "code": "<div class=\"field-plate\">\n  <span class=\"field-plate__orb\" aria-hidden=\"true\"></span>\n  <div class=\"field-plate__top\"><span>Field plate 01</span><span>Orbit grid</span></div>\n  <span class=\"field-plate__caption\">Static poster · zero WebGL</span>\n</div>",
   "preview": "<div class=\"lib-preview lib-preview--center\" data-preview aria-hidden=\"true\">\n  <div class=\"field-plate\">\n    <span class=\"field-plate__orb\" aria-hidden=\"true\"></span>\n    <div class=\"field-plate__top\"><span>Field plate 01</span><span>Orbit grid</span></div>\n    <span class=\"field-plate__caption\">Static poster · zero WebGL</span>\n  </div>\n</div>"
  }
 ]
};
