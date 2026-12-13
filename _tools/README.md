# Rebuild Ums/Design from the single design file

    node _tools/build.js "<path>/v5_Franchise_Calculation_Design.html" Ums/Design

Splits the design into one page per menu (`Ums/Design/<Group>/<Page>.html`),
`Ums/Design/assets/{design.css,design.js,nav.js}` and `Ums/Design/index.html`.
It also writes `route-map.json` at the repo root (used to build the old-link
map in 404.html); delete it after use.

Ums/Testcase/index.html is the test-case file copied as is.
