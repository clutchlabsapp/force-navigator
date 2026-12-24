document.addEventListener('DOMContentLoaded', function() {
	main()
})

// Offer to allow any Salesforce sites the browser hasn't granted yet (Firefox makes site access optional)
async function main() {
	const siteAccess = { "origins": chrome.runtime.getManifest().host_permissions }
	const section = document.getElementById("siteAccess")
	section.hidden = await chrome.permissions.contains(siteAccess)
	document.getElementById("allowSiteAccess").addEventListener("click", async ()=>{
		section.hidden = await chrome.permissions.request(siteAccess)
	})
}
