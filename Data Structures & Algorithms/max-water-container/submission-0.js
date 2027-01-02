class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let maxArea = 0;

        let right = heights.length - 1;

        while(left < right){
            let width = right - left;
            let height = Math.min(heights[left], heights[right]);
            let waterArea = width * height;

            if(heights[left] < heights[right]){
                left++;
            }else{
                right--;
            }

            maxArea = Math.max(waterArea, maxArea);

        }
        return maxArea;
    }
}
