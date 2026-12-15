function FindProxyForURL(url, host) {
 
    if (url.indexOf("https://www.whatismyip.com") === 0) {
        return "PROXY 104.238.176.200:10808";
    }
	
    if (url.indexOf("https://ip-check.info") === 0) {
        return "PROXY 104.238.176.200:10808";
    }
    return "DIRECT";
}