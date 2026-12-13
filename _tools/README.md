# Rebuild Erp/Design from the single design file

    node _tools/build.js "<path>/v5_Franchise_Calculation_Design.html" Erp/Design

Splits the design into one page per menu (`Erp/Design/<Group>/<Page>.html`),
`Erp/Design/assets/{design.css,design.js,nav.js}` and `Erp/Design/index.html`.
Then run `node _tools/make404.js` (uses the `route-map.json` that build.js writes, then deletes it) to
rebuild 404.html: old /Erp/Design/Student/… links and old hyphenated file names go to the current files.

Erp/Testcase/index.html is the test-case file copied as is.
