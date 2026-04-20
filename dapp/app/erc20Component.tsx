"use client";
import { useState } from "react";
import { getContract, Address } from "viem";
import { erc20Abi } from "./erc20abi";
import { ConnectWalletClient } from "./client";

export default function ERC20Component() {

  const [contractAddress, setContractAddress] = useState("");
  const [result, setResult] = useState("");

  const walletClient = ConnectWalletClient();

  async function handleClick() {

    const contract = getContract({
      address: contractAddress as Address,
      abi: erc20Abi,
      client: walletClient,
    });

    const name = await contract.read.name();
    const symbol = await contract.read.symbol();
    const supply = await contract.read.totalSupply();

    setResult(
      `Name: ${name}
Symbol: ${symbol}
Total Supply: ${supply}`
    );
  }

  return (
    <div className="card">

      <label>
        Contract Address:
        <input
          placeholder="0x..."
          value={contractAddress}
          onChange={(e) => setContractAddress(e.target.value)}
        />
      </label>

      <button
        className="px-8 py-2 rounded-md border"
        onClick={handleClick}
      >
        Get Token Info
      </button>

      <pre>{result}</pre>

    </div>
  );
}