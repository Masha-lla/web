import { defineConfig } from 'vite'
import base from './vite.config'
const assets = [{ assetId:'eip155:1/slip44:60',chainId:'eip155:1',symbol:'ETH',name:'Ethereum',precision:18 },{assetId:'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',chainId:'eip155:1',symbol:'USDC',name:'USD Coin',precision:6}]
const sources: Record<string,string> = {
  '../hooks/useAssets':`const assets=${JSON.stringify(assets)};const chains=[{chainId:'eip155:1',name:'Ethereum',nativeAsset:assets[0]}];export const useAssets=()=>({data:assets,isLoading:false});export const useChains=()=>({data:chains,isLoading:false});`,
  '../hooks/useBalances':`const data={};const loadingAssetIds=new Set();const refetchSpecific=()=>{};export const useMultiChainBalances=()=>({data,loadingAssetIds,refetchSpecific});`,
  '../hooks/useMarketData':`const data={};export const useAllMarketData=()=>({data});`,
  '../contexts/SwapWalletContext':`const evm={};export const useSwapWallet=()=>({evm});`,
  '../machines/SwapMachineContext':`export const SwapMachineCtx={useSelector:()=> 'eip155:1/slip44:60'};`,
}
export default defineConfig({...base,plugins:[...(base.plugins??[]),{name:'local-search-fixture',enforce:'pre',resolveId(source,importer){if(importer?.endsWith('TokenSelectModal.tsx')&&sources[source])return '\0fixture:'+source},load(id){if(id.startsWith('\0fixture:'))return sources[id.slice('\0fixture:'.length)]}}],server:{host:'127.0.0.1',port:5188}})
