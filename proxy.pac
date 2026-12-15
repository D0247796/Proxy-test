function FindProxyForURL(url, host) {
 
    if (url.indexOf("https://www.whatismyip.com") === 0) {
        return "PROXY 163.61.187.142:8282";
    }
	
    if (url.indexOf("https://ip-check.info") === 0) {
        return "PROXY 163.61.187.142:8282";
    }
    return "DIRECT";
}