import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const MintYutakaModule = buildModule("MintYutakaModule", (m) => {
  const contractAddress = m.getParameter(
    "contractAddress",
    process.env.CONTRACT_ADDRESS ?? ""
  );
  const recipient = m.getParameter("recipient", process.env.RECIPIENT ?? "");
  const tokenURI = m.getParameter("tokenURI", process.env.TOKEN_URI ?? "");

  if (!contractAddress || !recipient || !tokenURI) {
    throw new Error(
      "Missing mint params. Provide contractAddress, recipient, and tokenURI through an Ignition parameters file or env vars (CONTRACT_ADDRESS, RECIPIENT, TOKEN_URI)."
    );
  }

  const yutaka = m.contractAt("Yutaka", contractAddress);
  m.call(yutaka, "mintNFT", [recipient, tokenURI]);

  return { yutaka };
});

export default MintYutakaModule;