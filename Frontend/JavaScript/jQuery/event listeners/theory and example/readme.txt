Advanced Event Handling in jQuery
    you must look beyond simply making a button click work. P
    rofessional-grade JavaScript requires managing the lifecycle of an event, controlling how events travel through the DOM, and optimizing memory by cleaning up listeners when they are no longer needed.

1. The Event Lifecycle (Bubbling and Propagation)
    --->When an element in the DOM is clicked, the event does not just happen on that single element. 
    It triggers on the target element, and then "bubbles" upward through every parent element all the way to the document root.
    
    ---> If you have a <button> inside a <div class="card"> inside a <section>, clicking the button fires the button's click listener, then the card's click listener, then the section's click listener.
        ---> event.stopPropagation(): This method stops the bubbling process dead in its tracks. It tells the browser, "I have handled this event on the child; do not alert the parent elements."
        ---> Note: Do not confuse this with event.preventDefault(), which stops the default HTML action (like navigating to a link) but still allows the event to bubble.

2. Unbinding Event Listeners (.off())
    If you attach an event listener to an element, it stays in the browser's memory until the page is closed or the element is destroyed.
    In single-page applications, leaving unused event listeners active causes "memory leaks" and degraded performance.
        --> .off('event'): This method removes event listeners. For example, $('#btn').off('click') will strip all click listeners from that button.
    
3. Single-Use Listeners (.one())
    Sometimes you need an event to happen exactly once—for example, a "Welcome" popup that should only close once, or a button that fetches data on the first click but shouldn't fire again.
        --> .one('event', callback): This works exactly like .on(), but the moment the callback finishes executing, jQuery automatically runs .off() on it, cleaning it up instantly.

4. Event Namespacing
    If a button has multiple click listeners attached to it (e.g., one for analytics tracking, one for UI animation, and one for form submission), calling .off('click') will aggressively delete all of them.
        ---> Namespacing allows you to categorize your events using a dot notation: event.namespace.
        ---> Example: .on('click.analytics', ...) and .on('click.ui', ...).
        ---> If you later call .off('click.ui'), the analytics listener remains perfectly intact.

5. Passing Custom Data to Events
    ---> The .on() method accepts an optional parameter that allows you to pass a custom JavaScript object directly into the Event Object when the event is triggered. 
    This is highly useful for passing configuration data without relying on global variables.
    