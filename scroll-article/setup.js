{
    // This is an example of how to update the title and URL when articles come into view.
    // Adapt it to fit your website if needed or remove the code if you already have an
    // existing mechanism for this or simply don't want this behavior.
    let currentArticle = null
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting && currentArticle !== target) {
                currentArticle = target
                const { pathname, title } = currentArticle.dataset
                document.title = title
                window.history.replaceState({}, title, pathname)
            }
        })
    }, {
        rootMargin: '-50% 0px',
    })

    document.querySelectorAll('[data-pathname]').forEach((article) => observer.observe(article))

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

            .addContainer('native-scroll', adk.container.config()
                .abstract()
                .params({
                    adapters: {
                        'com.advisible.native.article': {
                            afterLoad: ({ err, item, elem }) => {
                                if (!err && item) {
                                    const { pathname, search, hash } = new URL(item.url)
                                    elem.dataset.pathname = pathname + search + hash
                                    elem.dataset.title = item.headline
                                    observer.observe(elem)
                                }
                            },
                        },
                    },
                }))

            .addContainer('native-scroll-desktop', adk.container.config()
                .breakpoints('sm', 'md', 'lg', 'xl')
                .extends('native-scroll'))

            .addContainer('native-scroll-mobile', adk.container.config()
                .breakpoints('xs')
                .extends('native-scroll'))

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
}
