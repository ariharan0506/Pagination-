import range from 'lodash/range'
import _ from 'lodash'

export const returnPaginationRange = (totalPage,page,limit,siblings) =>{

    let totalPageNoInArray = 7 + siblings;
    if(totalPageNoInArray >= totalPage){
        return _.range(1, totalPage + 1);
    }

    let leftsiblingsIndex = Math.max(page - siblings , 1)
    let rightsiblingsIndex = Math.min(page + siblings , totalPage)

    let showLeftDots = leftsiblingsIndex > 2;
    console.log(showLeftDots)
    let showRightDots = rightsiblingsIndex < totalPage - 2;
    console.log(showRightDots)

    if(!showLeftDots && showRightDots) {
        let leftItemCount = 3 + 2 * siblings;
        let leftRange = _.range(1,leftItemCount + 1);
        return [...leftRange , "..." , totalPage]
    }
    else if(showLeftDots && !showRightDots){
        let rightItemCount = 3 + 2 * siblings;
        let rightRange = _.range(totalPage - rightItemCount + 1,totalPage + 1)
        return [1 , "..." , ...rightRange]
    }
    else{
        let middleRange =_.range(leftsiblingsIndex,rightsiblingsIndex + 1);
        return[1 , " ..." , ...middleRange , "... " , totalPage];
    }
}