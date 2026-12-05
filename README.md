# product-finder
Product finder by line number

## Recorded voice

`voice-1.mp3` holds short spoken clips ("Bay 3,", "shelf 2,", "position 5." and the digits) that the page can play instead of the phone's own voice. They were made with SVOX Pico (British English), which is released under the Apache License 2.0. The file contains no product data.

## Reserve Scanner

`scanner/` is a second page: it logs scanned TUC barcodes against reserve locations and saves them to a Google Sheet through that Sheet's own Apps Script web app. The page holds no product data and no Sheet address. The phone is given the web app link once, and keeps it on the phone.
