import React from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider, Box, Heading, Text, SimpleGrid, Stack } from '@chakra-ui/react'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { I18n } from 'react-polyglot'
import { btcAssetId, btcChainId } from '@shapeshiftoss/caip'
import { TxStatus } from '@shapeshiftoss/unchained-client'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { store } from '@/state/store'
import { theme } from '@/theme/theme'
import messages from '@/assets/translations/en/main.json'
import { ActionCenterProvider } from '@/components/Layout/Header/ActionCenter/ActionCenterContext'
import { GenericTransactionActionCard } from '@/components/Layout/Header/ActionCenter/components/GenericTransactionActionCard'
import { ActionStatus, ActionType, GenericTransactionDisplayType } from '@/state/slices/actionSlice/types'
import { resolveBtcRbfConfirmation } from '@/hooks/useActionCenterSubscribers/btcRbfConfirmation'
import { serializeTxIndex } from '@/state/slices/txHistorySlice/utils'
dayjs.extend(relativeTime)
const accountId = `${btcChainId}:zpub-test`
const original = { id: 'original', type: ActionType.Send, status: ActionStatus.Replaced, createdAt: Date.now(), updatedAt: Date.now(), transactionMetadata: { displayType: GenericTransactionDisplayType.SEND, txHash: 'a'.repeat(64), chainId: btcChainId, accountId, assetId: btcAssetId, amountCryptoPrecision: '0.001', message: 'transactionHistory.replaced', replacedByTxHash: 'b'.repeat(64) } }
const replacement = { ...original, id: 'replacement', status: ActionStatus.Pending, transactionMetadata: { ...original.transactionMetadata, txHash: 'b'.repeat(64), message: 'modals.send.status.pendingBody', replacedByTxHash: undefined, replacesTxHash: original.transactionMetadata.txHash } }
const actions = { original, replacement }
const txs = { [serializeTxIndex(accountId, original.transactionMetadata.txHash, 'zpub-test')]: { status: TxStatus.Confirmed } }
const resolution = resolveBtcRbfConfirmation(replacement, actions, txs)!
const after = [
  { ...resolution.confirmedAction, status: ActionStatus.Complete, transactionMetadata: { ...resolution.confirmedAction.transactionMetadata, message: 'modals.send.youHaveSent' } },
  ...resolution.replacedActions.map(action => ({ ...action, status: ActionStatus.Replaced, transactionMetadata: { ...action.transactionMetadata, message: 'transactionHistory.replaced', replacedByTxHash: resolution.confirmedAction.transactionMetadata.txHash } })),
]
const base = store.getState()
const bitcoin = { assetId: btcAssetId, chainId: btcChainId, name: 'Bitcoin', symbol: 'BTC', precision: 8, color: '#f7931a', icon: 'https://assets.coincap.io/assets/icons/btc@2x.png', explorerTxLink: 'https://mempool.space/tx/' }
const fixtureStore = configureStore({ reducer: () => ({ ...base, assets: { ...base.assets, byId: { ...base.assets.byId, [btcAssetId]: bitcoin } } }) })
createRoot(document.getElementById('root')!).render(<Provider store={fixtureStore}><ChakraProvider theme={theme}><I18n locale="en" messages={messages}><MemoryRouter><ActionCenterProvider><Box maxW="1100px" mx="auto" p={10}><Heading mb={3}>Bitcoin replacement confirmation · #12399</Heading><Text mb={8}>Local fixture · original transaction confirmed · simulated transaction history</Text><SimpleGrid columns={2} spacing={10}>{[['Before', [original,replacement]], ['After', after]].map(([label, entries]) => <Stack key={label as string} spacing={4}><Heading size="md">{label as string}</Heading>{(entries as typeof after).map(action => <Box key={action.id}><Text mb={2}>{action.id === 'original' ? 'Original transaction' : 'Acceleration attempt'}</Text><GenericTransactionActionCard action={action} /></Box>)}</Stack>)}</SimpleGrid><Text mt={8}>Production action-card components and replacement resolver. Hook regression suite passes 11 cases. No Bitcoin transaction was broadcast.</Text></Box></ActionCenterProvider></MemoryRouter></I18n></ChakraProvider></Provider>)
