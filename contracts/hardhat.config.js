require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 1337
    },
    polygon: {
      url: "https://polygon-rpc.com",
      chainId: 137,
      accounts: [] // Add private keys for deployment
    },
    celo: {
      url: "https://forno.celo.org",
      chainId: 42220,
      accounts: [] // Add private keys for deployment
    }
  },
  paths: {
    sources: "./",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
