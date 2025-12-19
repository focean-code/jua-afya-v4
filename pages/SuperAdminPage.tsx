import { useLocation } from "react-router-dom"
import SuperAdminDashboard from "../components/SuperAdminDashboard"
import useStore from "../store"

const SuperAdminPage = () => {
    const location = useLocation()
    const { currentUser, settings, actions } = useStore()

    // Extract tab from route (e.g., /sa-overview -> overview)
    const tab = location.pathname.replace("/sa-", "") as any

    if (!currentUser) return null

    return (
        <SuperAdminDashboard
            currentUser={currentUser}
            switchUser={actions.switchUser}
            team={settings.team}
            activeTab={tab}
        />
    )
}

export default SuperAdminPage
