function FindProxyForURL(url, host) {
 
	var proxy = "PROXY 46.70.177.130:6455";

    var domains = [
        "ip-check.info",
        "whatismyip.com"
    ];

    for (var i = 0; i < domains.length; i++) {
        if (host === domains[i] ||
            dnsDomainIs(host, "." + domains[i])) {
            return proxy;
        }
    }

    return "DIRECT";
}
