import { Route, Switch, Link } from 'wouter'
import Home from './pages/Home'
import AIServices from './pages/AIServices'
import AITools from './pages/AITools'
import ContractorSearch from './pages/ContractorSearch'
import ProMembership from './pages/ProMembership'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ThankYou from './pages/ThankYou'
import SubscriptionConfirmed from './pages/SubscriptionConfirmed'

export default function App() {
  return (
    <>
      <nav className="border-b border-gray-300 bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link href="/">
              <a className="text-2xl font-bold text-gray-900 hover:text-gray-700">
                ProConnect
              </a>
            </Link>
            <div className="flex gap-1 flex-wrap justify-end">
              <Link href="/">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  Home
                </a>
              </Link>
              <Link href="/ai-services">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  AI Services
                </a>
              </Link>
              <Link href="/ai-tools">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  AI Tools
                </a>
              </Link>
              <Link href="/contractor-search">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  Contractor Search
                </a>
              </Link>
              <Link href="/pro-membership">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  Pro Membership
                </a>
              </Link>
              <Link href="/login">
                <a className="px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded">
                  Login
                </a>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Switch>
        <Route path="/" component={Home} />
        <Route path="/ai-services" component={AIServices} />
        <Route path="/ai-tools" component={AITools} />
        <Route path="/contractor-search" component={ContractorSearch} />
        <Route path="/pro-membership" component={ProMembership} />
        <Route path="/login" component={Login} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/thank-you" component={ThankYou} />
        <Route path="/subscription-confirmed" component={SubscriptionConfirmed} />
      </Switch>
    </>
  )
}
