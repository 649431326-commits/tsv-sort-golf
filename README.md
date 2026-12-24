# tsv-sort-golf

Byte-golf entry for make.fun's [Byte Golf: Sort TSV Rows by Column Two](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259) bounty.

`main.ts` (325 bytes) sorts TSV rows by their second field in numeric-aware
order: each digit run in the key is padded to 99 digits, so plain string
comparison then compares digit runs by value at any length (leading zeros
equal), other characters by ASCII code, and shorter keys first. The sort is
stable, so equal keys keep input order. It reads the one file in
`MAKEFUN_INPUT_DIR` (default `/input`) and writes the sorted rows, each
LF-terminated, to the matching `.out` file in `MAKEFUN_OUTPUT_DIR`
(default `/output`).
