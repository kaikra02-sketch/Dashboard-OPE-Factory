$(() => {
    localStorage.clear();
    getMonthly()
    $('#btnSearchActual').click(() => {
        getMonthly()
    })
})
const getMonthly = async () => {
    $(".wrapper").removeClass('d-none');
    let selectedMonth = $('#selMonth').val();
    let selectedDep = $('#selDepartment').val(); 
    // alert(selectedMonth);
    // alert(selectedDep);
    let response = await fetch(`${base_url('production/getProductionMonthly')}?month=${selectedMonth}&dep=${selectedDep}`);
    let data = await response.json();
    if (data.data.length === 0) {
        $('#tblActualMonthly thead').empty();
        $('#tblActualMonthly tbody').empty();
        return
    }
    const resultArray = Object.entries(data.data).map(([key, value]) => ({
        id: key,
        data: Object.entries(value).map(([subKey, subValue]) => ({
            date: subKey,
            ...subValue,
        })),
    }));
    let thead = '', tbody = '';
    let dayOfMonth = resultArray[0].data.length;
    let totalPlan = new Array(dayOfMonth).fill(0); 
    let totalActual = new Array(dayOfMonth).fill(0); 
    resultArray.forEach(elem => {
        let lineCode = elem.id;
        thead = `<tr>
                    <th class="text-white">LINE CD</th>
                    <th></th>`;

        let trPlan   = `<tr>
                            <td rowspan="3">
                                <a href="${base_url()}production/actualSum?pdname=${selectedDep}&linecd=${lineCode}&selecteddate=${selectedMonth}" class="btn btn-secondary">${lineCode}</a>
                            </td>
                            <td class="fw-bold text-dark">Plan</td>`;
        let trActual = `<tr><td class="fw-bold text-dark">Actual</td>`;
        let trDiff   = `<tr><td class="fw-bold text-dark">Diff</td>`;   
        let sum = {
            plan: 0,
            actual: 0,
            diff:0
        }                  
        elem.data.forEach(item => {
            let currentDate = `${selectedMonth}-${item.date}`;

            thead += `<th class="text-white">${item.date}</th>`;

            let [planVal, planClass] = validValue(item.plan, currentDate);
            let [actualVal, actualClass] = validValue(item.actual, currentDate);
            let [diffVal, diffClass] = validValue(item.diff, currentDate, true);

            totalPlan[item.date - 1] += parseInt(item.plan);
            totalActual[item.date - 1] += parseInt(item.actual);

            sum.plan   += parseInt(planVal || 0);
            sum.actual += parseInt(actualVal || 0);
            sum.diff   += parseInt(diffVal || 0);

            trPlan   += `<td class="text-center ${planClass}">${planVal}</td>`;
            trActual += `<td class="text-center ${actualClass}">${actualVal}</td>`;
            trDiff   += `<td class="text-center ${diffClass}">${diffVal}</td>`;

        })

        let [sumDiffVal, sumDiffClass] = validValue(sum.diff, '', true);

        trPlan   += `<td>${sum.plan}</td></tr>`;
        trActual += `<td>${sum.actual}</td></tr>`;
        trDiff   += `<td class="${sumDiffClass} ${sumDiffVal == 0 ? 'bg-white' : ''}">${sumDiffVal}</td></tr>`;

        thead += `<th class="text-white">Total</th></tr>`;
        tbody += trPlan + trActual + trDiff
    })

    // summary monthly

    let trPlan = `<tr>
                    <td rowspan="3" class="text-center"><button class="btn btn-secondary">Total</button></td>
                    <td class="fw-bold text-dark">Plan</td>`;
    let trActual = `<tr><td class="fw-bold text-dark">Actual</td>`;
    let trDiff   = `<tr><td class="fw-bold text-dark">Diff</td>`;

    for (let index = 1; index <= dayOfMonth; index++) {
        let currentDate = `${selectedMonth}-${index}`;
        
        let [planVal, planClassName] = validValue(totalPlan[index - 1], currentDate);
        let [actualVal, actualClassName] = validValue(totalActual[index - 1], currentDate);
        let [diffVal, diffClassName] = validValue(totalActual[index - 1] - totalPlan[index - 1], currentDate, true);

        trPlan   += `<td class="text-center ${planClassName}">${planVal || 0}</td>`;
        trActual += `<td class="text-center ${actualClassName}">${actualVal || 0}</td>`;
        trDiff   += `<td class="text-center ${diffClassName}">${diffVal || 0}</td>`;
    }

    let sumTotalPlan = totalPlan.reduce(summaryVal, 0);
    let sumTotalActual = totalActual.reduce(summaryVal, 0);
    let [sumTotalDiff, diffClassName] = validValue(sumTotalActual - sumTotalPlan, '', true);

    trPlan   += `<td>${sumTotalPlan}</td></tr>`;
    trActual += `<td>${sumTotalActual}</td></tr>`;
    trDiff   += `<td class="${diffClassName}">${sumTotalDiff}</td></tr>`;

    tbody += trPlan + trActual + trDiff;

    $('#tblActualMonthly thead').html(thead);
    $('#tblActualMonthly tbody').html(tbody);

    console.log(resultArray, dayOfMonth);

    $(".wrapper").addClass('d-none');
}
const summaryVal = (accumulator, a) => {
    return accumulator + a;
}
const validValue = (value, currentDate, isMinus = false) => {
    let resVal = value, resClassName;
    if (value == 0) {
        resVal = '';
        resClassName = getDayOfWeek(currentDate) == 0 ? 'sun' : getDayOfWeek(currentDate) == 6 ? 'sat' : 'disabled' ;
    } else {
        resClassName = getDayOfWeek(currentDate) == 0 ? 'sun' : getDayOfWeek(currentDate) == 6 ? 'sat' : '' ;
        if (isMinus) {
            resClassName = value > 0 ? 'plus' : 'minus';
        }
    }
    return [resVal, resClassName];
}
const getDayOfWeek = (date) => {
    let resDate = new Date(date);
    return resDate.getDay();
}
function exportActual()
    {
        var tab_text="<table border='1px'><tr bgcolor=''>";
        var textRange; var j=0;
        tab = document.getElementById('tblActualMonthly'); // id of table

        for(j = 0 ; j < tab.rows.length ; j++) 
        {     
            tab_text=tab_text+tab.rows[j].innerHTML+"</tr>";
            //tab_text=tab_text+"</tr>";
        }

        tab_text=tab_text+"</table>";
        tab_text= tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
        tab_text= tab_text.replace(/<img[^>]*>/gi,""); // remove if u want images in your table
        tab_text= tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

        var ua = window.navigator.userAgent;
        var msie = ua.indexOf("MSIE "); 

        if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./))      // If Internet Explorer
        {
            txtArea1.document.open("txt/html","replace");
            txtArea1.document.write(tab_text);
            txtArea1.document.close();
            txtArea1.focus(); 
            sa=txtArea1.document.execCommand("SaveAs",true,"Say Thanks to Sumit.xls");
        }  
        else                 //other browser not tested on IE 11
            sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));  

        return (sa);
    }
$(document).ready(function () {
        new $.fn.dataTable.FixedHeader(tblActualMonthly, {
            "top": 50, // ระยะหัวข้อจากด้านบนของตาราง
            "zTop": 1001 // ระยะ z-index ของหัวข้อ
        });
});