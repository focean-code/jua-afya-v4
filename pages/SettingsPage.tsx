import Settings from "../components/Settings"
import useStore from "../store"

const SettingsPage = () => {
    const { darkMode, settings, actions } = useStore()

    return (
        <Settings
            isDarkMode={darkMode}
            toggleTheme={actions.toggleTheme}
            settings={settings}
            updateSettings={actions.updateSettings}
        />
    )
}

export default SettingsPage
