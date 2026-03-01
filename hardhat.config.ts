import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-ignition-ethers";
import * as dotenv from "dotenv";

dotenv.config();

const { LISK_SEPOLIA_RPC_URL, PRIVATE_KEY } = process.env;

const config: HardhatUserConfig = {
    solidity: "0.8.28",
    networks: {
        liskSepolia: {
            url: LISK_SEPOLIA_RPC_URL || "",
            chainId: 4202,
            accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
        }
    },
    etherscan: {
        apiKey: {
            liskSepolia: process.env.LISK_SEPOLIA_API_KEY || "empty-api-key"
        },
        customChains: [
            {
                network: "liskSepolia",
                chainId: 4202,
                urls: {
                    apiURL: "https://sepolia-blockscout.lisk.com/api",
                    browserURL: "https://sepolia-blockscout.lisk.com"
                }
            }
        ]
    }
};

export default config;