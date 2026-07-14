$(async () => {
    localStorage.clear();
    const urlSearchParams = new URLSearchParams(window.location.search);
    let selecteddate = urlSearchParams.get('selecteddate');
    let pdname = urlSearchParams.get('pdname');
    let linecd = urlSearchParams.get('linecd');
    getActualSum(selecteddate, pdname, linecd);
    await getLineCode();
    $('#selMonth').val(selecteddate);
    $('#selDepartment').val(pdname);
    $('#selLineCode').val(linecd);
    $('#btnSearchActual').click(() => {
        let selecteddate = $('#selMonth').val();
        let pdname = $('#selDepartment').val();
        let linecd = $('#selLineCode').val();
        getActualSum(selecteddate, pdname, linecd);
    })
    $('#selDepartment').change(async (e) => {
        let pd = $(e.currentTarget).val();
        console.log();
        // alert(pd);
        const response = await fetch(`${base_url('production/getLineByPd')}/${pd}`);
        const data = await response.json();
        
        let option = '';
        data?.forEach(elem => {
            option += `<option value="${elem.line_cd}">${elem.line_cd}</option>`
        })
        $('#selLineCode').html(option);
    })
})
const getActualSum = async (selecteddate, pdname, linecd) => {
    $(".wrapper").removeClass('d-none');

    const formData = new FormData();
    formData.append('selecteddate', selecteddate);
    formData.append('pdname', pdname);
    formData.append('linecd', linecd);
    const response = await fetch(`${base_url('production/getActualSum')}`, {
        method: 'POST',
        body: formData
    })
    const data = await response.json();
    

    if (data.data.length === 0) {
        $('#tblActualLine thead').empty();
        $('#tblActualLine tbody').empty();
        $(".wrapper").addClass('d-none');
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
        let itemCd = elem.id;
        thead = `<tr>
                    <th class="text-white">ITEM CD</th>
                    <th></th>`;

        let trPlan   = `<tr>
                            <td rowspan="3">
                                <span class="fw-bold" style="color:#2c2c2c;">${itemCd}</span>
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
            let currentDate = `${selecteddate}-${item.date}`;

            thead += `<th class="text-white"><a href="${base_url('production/actualSum')}?pdname=${pdname}&linecd=${linecd}&selecteddate=${selecteddate}&day=${item.date}">${item.date}</a></th>`;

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
                    <td rowspan="3" class="text-center"><span class="fw-bold" style="color:#2c2c2c;">Total</span></td>
                    <td class="fw-bold text-dark">Plan</td>`;
    let trActual = `<tr><td class="fw-bold text-dark">Actual</td>`;
    let trDiff   = `<tr><td class="fw-bold text-dark">Diff</td>`;

    for (let index = 1; index <= dayOfMonth; index++) {
        let currentDate = `${selecteddate}-${index}`;
        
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

    $('#tblActualLine thead').html(thead);
    $('#tblActualLine tbody').html(tbody);

    console.log(resultArray, dayOfMonth);

    $(".wrapper").addClass('d-none');
}
const getLineCode = async () => {
    let dep = $('#selDepartment').val();
    const response = await fetch(`${base_url('production/getLineByPd/')}${dep}`);
    const data = await response.json();
    
    let option = '';
    data?.forEach(element => {
        option += `<option value="${element.line_cd}">${element.line_cd}</option>`
    });
    $('#selLineCode').html(option);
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
function exportActualByLine()
    {
        var tab_text="<table border='1px'><tr bgcolor=''>";
        var textRange; var j=0;
        tab = document.getElementById('tblActualLine'); // id of table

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