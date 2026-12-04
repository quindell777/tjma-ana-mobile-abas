import { versionRoutes } from '../kit'
import { Assistente } from './Assistente'
import { SEG } from './config'
import { Home } from './Home'
import { Login } from './Login'
import { Mais } from './Mais'
import { Shell } from './Shell'
import { ToolPage } from './ToolPage'

export const routesM1 = versionRoutes({ seg: SEG, Login, Shell, Home, Assistente, Tool: ToolPage, extra: { mais: Mais } })
