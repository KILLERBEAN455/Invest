let currentAsset = "";

function openDeposit(assetName) {
    currentAsset = assetName;
    document.getElementById('modalTitle').innerText = "Invest in " + assetName;
    document.getElementById('depositModal').style.display = "flex";
}

function closeModal() {
    document.getElementById('depositModal').style.display = "none";
}

function processDeposit() {
    const amount = document.getElementById('depositAmount').value;
    if(amount < 50) {
        alert("Minimum investment is $50");
        return;
    }
    
    // Simulate a successful transaction
    alert(`Successfully deposited $${amount} into ${currentAsset}!`);
    document.getElementById('balance').innerText = `$${amount}.00`;
    closeModal();
}
