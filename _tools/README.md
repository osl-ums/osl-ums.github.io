# Rebuild Ums/Design from the single design file

    node _tools/build.js "<path>/v5_Franchise_Calculation_Design.html" Ums/Design

Splits the design into one page per menu (`Ums/Design/<Group>/<Page>.html`),
`Ums/Design/assets/{design.css,design.js,nav.js}` and `Ums/Design/index.html`.
Then run `node _tools/make404.js` (uses the `route-map.json` that build.js writes, then deletes it) to
rebuild 404.html: old /Ums/Design/Student/… links and old hyphenated file names go to the current files.

Ums/Testcase/index.html is the test-case file copied as is.
