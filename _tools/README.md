# Rebuild Erp/Design from the single design file

    node _tools/build.js "<path>/v5_Franchise_Calculation_Design.html" Erp/Design

Splits the design into one page per menu (`Erp/Design/<Group>/<Page>.html`),
`Erp/Design/assets/{design.css,design.js,nav.js}` and `Erp/Design/index.html`.
Then run `node _tools/make404.js` (uses the `route-map.json` that build.js writes, then deletes it) to
rebuild 404.html: old /Erp/Design/Student/… links and old hyphenated file names go to the current files.

Erp/Testcase/index.html is the test-case file copied as is.

# Rebuild Erp/Testcase from the single test-case file

    node _tools/buildtc.js "<path>/v5_Franchise_Test_Cases.html" Erp/Testcase "<path>/v5_Franchise_Calculation_Design.html"

One page per design page that has test cases (`Erp/Testcase/<Group>/<Page>.html`,
MoneyReceiptPrint.html in both groups), `All.html` with every case, and an
index. Status/Remarks are kept per TC ID in localStorage, so they are shared by
all pages. Run make404.js afterwards.

Testcase pages get a UMS-style navbar and menu sidebar from `_tools/tcshell.js`.
The version (chip and the TC header) comes from the design's `VC_VERSIONS` /
`VC_CURRENT`, so design and test cases always show the same version (v1.0.x, +1 per change).
