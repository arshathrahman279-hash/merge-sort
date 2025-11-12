
function mergeTwoLists(arrA, arrB) {
    
    let result = [];
    let i = 0, j = 0;
    while (i < arrA.length && j < arrB.length) {
        if (arrA[i] < arrB[j]) {
            result.push(arrA[i++]);
        } else {
            result.push(arrB[j++]);
        }
    }
    return result.concat(arrA.slice(i)).concat(arrB.slice(j));
}


function getMergeOptimized(lists) {
    if (lists.length === 0) return [];
    
     
    
    let end = lists.length - 1;
    let interval = 1;
    
    while (interval <= end) {
        for (let i = 0; i + interval <= end; i += interval * 2) {
            lists[i] = mergeTwoLists(lists[i], lists[i + interval]);
        }
        interval *= 2;
    }
    
    return lists[0];
}

