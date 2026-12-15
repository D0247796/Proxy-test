function FindProxyForURL(url, host) {
 
    if (url.indexOf("https://www.whatismyip.com") === 0) {
        return "PROXY 104.168.172.26:3138";
    }
	
    if (url.indexOf("https://ip-check.info") === 0) {
        return "PROXY 104.168.172.26:3138";
    }

    return "DIRECT";
}