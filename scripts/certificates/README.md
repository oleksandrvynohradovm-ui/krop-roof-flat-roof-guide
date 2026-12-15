# Public intermediate certificate for source verification

Sweetondale's server omitted the Sectigo Public Server Authentication CA DV R36 intermediate in the observed TLS chain. The public intermediate was retrieved from its CA issuer URL, http://crt.sectigo.com/SectigoPublicServerAuthenticationCADVR36.crt. Its signature chain and the website certificate were verified with OpenSSL against Git's installed CA bundle before adding it.

SHA-256 fingerprint of the DER certificate is 8C54C334B66BA4E426772AF4A3F9136C19A1AEC729FDB28C535C07A5A4EF22E0. Its validity runs from 2021-03-22 through 2036-03-21. The workflow adds the intermediate through NODE_EXTRA_CA_CERTS. Certificate and hostname checks remain enabled. Unexpected replacements need a new chain verification.

The external source check still fails on any unsuccessful URL. The certificate supplies missing chain information. It does not change source content or assert technical applicability.
