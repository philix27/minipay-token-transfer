

import {  parseEther } from 'ethers'
import { toast } from 'sonner'
import { TokenId } from 'src/lib/config/tokens'
import { createWalletClient, custom } from 'viem'
import { celo } from 'viem/chains'
import { useSendTransaction } from 'wagmi'
import {  shortString } from '../lib/utils'

import StableTokenABI from './cusdAbi.json'


const tokenAddress: Record<TokenId, string> = {
  [TokenId.CELO]: '0x471EcE3750Da237f93B8E339c536989b8978a438',
  [TokenId.cUSD]: '0x765DE816845861e75A25fCA122bb6898B8B1282a',
  [TokenId.cEUR]: '0xD8763CBa276a3738E6DE85b4b3bF5FDed6D6cA73',
  [TokenId.cREAL]: '0xe8537a3d056DA446677B9E9d6c5dB704EaAb4787',
  [TokenId.USDC]: '0xcebA9300f2b948710d2653dD7B07f33A8B32118C',
  [TokenId.USDT]: '0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e',
  [TokenId.axlUSDC]: '0xEB466342C4d449BC9f53A865D5Cb90586f405215',
  [TokenId.axlEUROC]: '0x061cc5a2C863E0C1Cb404006D559dB18A34C762d',
  [TokenId.eXOF]: '0x73F93dcc49cB8A239e2032663e9475dd5ef29A08',
  [TokenId.cKES]: '0x456a3D042C0DbD3db53D5489e98dFb038553B0d0',
  [TokenId.PUSO]: '0x105d4A9306D2E55a71d2Eb95B81553AE1dC20d7B',
  [TokenId.cCOP]: '0x8A567e2aE79CA692Bd748aB832081C45de4041eA',
  [TokenId.cGHS]: '0xfAeA5F3404bbA20D3cc2f8C4B0A888F55a3c7313',
}


export function useSendTokenWeb() {
  const { data: hash, sendTransaction } = useSendTransaction()

  const sendErc20 = async (props: { recipient: string; amount: string; token: TokenId }) => {
    if (!window.ethereum) {
      throw new Error('No eth connection')
      // return { success: false, transactionHash: null }
    }
    // const _chainId = 42220
    const privateClient = createWalletClient({
      chain: celo,
      // chain: _chainId === celo.id ? celo : celoAlfajores,
      transport: custom(window.ethereum),
    })

    // const publicClient = createPublicClient({
    //   chain: _chainId === celo.id ? celo : celoAlfajores,
    //   transport: custom(window.ethereum),
    // })

    try {
      const [address] = await privateClient.getAddresses()

      // const { request: rqst } = await publicClient.simulateContract({
      //   account: address,
      //   address: tokenAddress[props.token] as `0x${string}`,
      //   abi: ERC20_ABI,
      //   functionName: 'transfer',
      //   args: [props.recipient, parseEther(props.amount)],
      // })

      const amountInWei = parseEther(props.amount)
      const txHash = await privateClient.writeContract({
        // rqst,
        address: tokenAddress[props.token] as `0x${string}`,
        abi: StableTokenABI.abi,
        functionName: 'transfer',
        account: address,
        args: [props.recipient, amountInWei],
      })

      return txHash as string
    } catch (err: any) {
      throw new Error(err.message.toString())
      // return { success: false, transactionHash: null }
    }
  }

  const sendNative = async (props: { recipient: string; amount: string }) => {
    sendTransaction({
      to: props.recipient as `0x${string}`,
      value: parseEther(props.amount),
    })
    toast.success(`Send Native Success! Hash: ${shortString(hash)}`)
  }

  return { sendErc20, sendNative }
}
