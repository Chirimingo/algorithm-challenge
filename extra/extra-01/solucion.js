var debounce = function(fn, t) {
    let timer = null;

    return function(...args) {
        if (timer !== null) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            fn(...args);
            timer = null;
        }, t);
    };
};