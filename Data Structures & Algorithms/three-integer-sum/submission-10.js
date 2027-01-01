class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        const result = [];
        nums.sort( (a,b) => a - b);

        for(let i = 0; i < nums.length; i++){
            
            if( i > 0 && nums[i] === nums[i - 1]) continue;
            let j = i + 1;
            let k = nums.length - 1;
            while(j < k ){
                const sum = nums[i] + nums[j] + nums[k];
                if(sum === 0){
                    result.push([nums[i], nums[j], nums[k]]);
                    while( j < k && nums[j] === nums[j + 1]) j++;
                    while( j < k && nums[k] === nums [k -1]) k--;
                    j++;
                    k--;
                }else if(sum < 0){
                    j++;
                }else{
                    k--;
                }
            }

        }
        return result;

        // create empty array result that will store all valid triplets
        // sort input nums array
        // traverse through the sorted array
        // if condition 
            // i < 0, check current nums[i] === nums[i - 1]
                // continue
        // j = i + 1;
        // k = nums.length - 1;
        // while condtion that checks whether j < k
        // variable sum equals nums[i] + nums[j] + nums[k]
        // check sum === 0
            // push elements to result
            // while loop checking j < k and nums[j] === nums[j + 1] j++
            // while loop checking j < k and nums[k] === nums[k - 1] k--;
            // j++;
            // k--;
            // check sum < 0 j++
            // else decrement k--



        
    }
}
