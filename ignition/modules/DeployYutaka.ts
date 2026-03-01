import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const DeployYutakaModule = buildModule("DeployYutakaModule", (m) => {
  const yutaka = m.contract("Yutaka");

  return { yutaka };
});

export default DeployYutakaModule;