# Yutaka NFT Hardhat Project

## Scripts

- Compile: `npm run compile`
- Test: `npm run test`
- Deploy (default network): `npm run deploy`
- Deploy (Lisk Sepolia): `npm run deploy:liskSepolia`

## Mint an NFT

The `mintNFT` function is `onlyOwner`, so the wallet from your Hardhat network config must be the contract owner.

Minting now uses Hardhat Ignition (`ignition/modules/MintYutaka.ts`).

### With environment variables

```shell
set CONTRACT_ADDRESS=0xYourContractAddress
set RECIPIENT=0xRecipientAddress
set TOKEN_URI=https://example.com/metadata.json
npm run mint:liskSepolia
```

### With Ignition parameters file (optional)

Create a params file (for example `ignition/parameters/mint.liskSepolia.json`):

```json
{
	"MintYutakaModule": {
		"contractAddress": "0xYourContractAddress",
		"recipient": "0xRecipientAddress",
		"tokenURI": "https://example.com/metadata.json"
	}
}
```

Then run:

```shell
npm run mint:liskSepolia -- --parameters ignition/parameters/mint.liskSepolia.json
```
