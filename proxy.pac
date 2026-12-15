function FindProxyForURL(url, host) {
 
    if (url.indexOf("https://www.whatismyip.com") === 0) {
        return "PROXY 155.254.35.53:8443";
    }
	
    if (url.indexOf("https://ip-check.info") === 0) {
        return "PROXY 155.254.35.53:8443";
    }
	return "PROXY 155.254.35.53:8443";
    return "DIRECT";
}