// function makeMeActive(clickedElement, tabId) {
//     // STEP 1: Saare buttons ko dhundo aur unse 'active' class chhinu (Remove karo)
//     const buttons = document.querySelectorAll('.stat-item');
//     buttons.forEach(btn => {
//         btn.classList.remove('active');
//     });

//     // STEP 2: Ab sirf us button pe 'active' class lagao jise click kiya gaya hai
//     clickedElement.classList.add('active');

//     // STEP 3: Content area ko bhi change karo (Niche wala div dikhao)
//     // Pehle saare tabs chhupao
//     const tabs = document.querySelectorAll('.tab-content');
//     tabs.forEach(tab => {
//         tab.style.display = 'none';
//         tab.classList.remove('active-content');
//     });

//     // Jo ID click hui hai us wala content dikhao
//     const targetTab = document.getElementById(tabId);
//     if(targetTab) {
//         targetTab.style.display = 'block';
//         setTimeout(() => {
//             targetTab.classList.add('active-content');
//         }, 10);
//     }
// }

// function showTab(tabId, element) {
//     // 1. Pehle saare tabs ko hide karo
//     const tabs = document.querySelectorAll('.tab-content');
//     tabs.forEach(tab => {
//         tab.classList.remove('active-content');
//         tab.style.display = 'none';
//     });

//     // 2. Saare buttons se active color hatao
//     const buttons = document.querySelectorAll('.stat-item');
//     buttons.forEach(btn => btn.classList.remove('active'));

//     // 3. Jo ID click hui hai use show karo
//     const activeTab = document.getElementById(tabId);
//     if (activeTab) {
//         activeTab.style.display = 'block';
//         // Timeout zaroori hai animation trigger karne ke liye
//         setTimeout(() => {
//             activeTab.classList.add('active-content');
//         }, 10);
//     }

//     // 4. Button ko active color do
//     element.classList.add('active');
// }
function showTab(tabId, clickedElement) {
        // 1. Remove 'active' class from all buttons
        const allButtons = document.querySelectorAll('.stat-item');
        allButtons.forEach(btn => btn.classList.remove('active'));

        // 2. Add 'active' class to clicked button
        clickedElement.classList.add('active');

        // 3. Hide all tabs and remove animation classes
        const allTabs = document.querySelectorAll('.tab-content');
        allTabs.forEach(tab => {
            tab.classList.remove('active-content');
            tab.style.display = 'none';
        });

        // 4. Show the selected tab
        const targetContent = document.getElementById(tabId);
        if (targetContent) {
            // Display: block makes it exist in the DOM flow
            targetContent.style.display = 'block';

            // Tiny timeout allows the browser to trigger the CSS transition
            setTimeout(() => {
                targetContent.classList.add('active-content');
            }, 20);
        }
    }