import WalletComponent from "./walletComponent";
import TransactionComponent from "./transactionComponent";
import ERC20Component from "./erc20Component";
import TokenComponent from "./tokenComponent";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="flex flex-col items-center justify-center py-16">
        <WalletComponent />
        <TransactionComponent />
        <TokenComponent />
        <ERC20Component />
      </div>
    </main>
  );
}