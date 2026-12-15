function FindProxyForURL(url, host) {
 
    if (url.indexOf("https://www.whatismyip.com") === 0) {
        return "PROXY 129.153.97.250:9443";
    }
	
    if (url.indexOf("https://ip-check.info") === 0) {
        return "PROXY 129.153.97.250:9443";
    }
    return "PROXY 129.153.97.250:9443";
}
