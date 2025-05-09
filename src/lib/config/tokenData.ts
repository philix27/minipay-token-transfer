

import * as t from './tokens'
import { Token, cUSD } from './tokens'

export interface IToken extends Token {
  fullName: string

}
export const tokensList: IToken[] = [
  { fullName: 'Celo Dollar',  ...cUSD },

  { fullName: 'Celo Token',  ...t.CELO },
  { fullName: 'Celo Dollar',  ...t.PUSO },
  { fullName: 'US Dollar Tether',  ...t.USDT },
  {
    fullName: 'Ax EURO',
    
    ...t.axlEUROC,
  },
  {
    fullName: 'Ax US Dollar',
    
    ...t.axlEUROC,
  },
  { fullName: 'Celo Dollar',  ...t.cCOP },
  { fullName: 'Euro',  ...t.cEUR },
  { fullName: 'Ghana Cedis',  ...t.cGHS },
  { fullName: 'Kenya Shillings',  ...t.cKES },
  { fullName: 'Celo REAL',  ...t.cREAL },
  // { fullName: 'Celo Dollar', imgUrl: TokenIcons.eXOFIcon, ...t.eXOF },
]
