adk.cmd.push(() => {
    const { publisherId, publisherRoot } = window.advisible

    adk.config()
        .addBreakpoint('xs', 250)
        .addBreakpoint('sm', 768)
        .addBreakpoint('md', 1024)
        .addBreakpoint('lg', 1200)
        .addBreakpoint('xl', 1340)

        .addTemplate('com.advisible.native.article', adk.template.config()
            .url(`${publisherRoot}/template.html`))

        .addContainer('native-article', adk.container.config()
            .provider('adk.native.article')
            .params({
                itemId: window.location.hash.slice(1),
                afterLoad: ({ err, item }) => {
                    if (!err && item) {
                        window.document.title = item.headline
                    }
                },
            }))

        .init(publisherId)

    // For SPA users: container attachment is handled automatically
    // by the adk-react library, so the following code can be omitted:
    const handleReady = () => {
        adk.container.attach()
    }

    document.readyState === 'loading' ?
        document.addEventListener('DOMContentLoaded', handleReady) :
        handleReady()
})
