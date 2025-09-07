const allPriority = ["low", "medium", "high","urgent"]
const allStatus = ["pending", "in_progress", "completed","archived"]

export const getPriority = () => {
        const priorities = allPriority.map(priority =>
            ({ value: priority, label: priority })
        )
        return priorities;
    }

export const getStatus = () => {
     const status = allStatus.map(status =>
            ({ value: status, label: status })
        )
        return status;
}