$(() => {
    localStorage.clear();
    getBalance();   
    $('#btnSearchActual').click(() => {
        // alert($('[name=selMonth]').val());
        getBalance();
    })    
    $('#selDepartment').change(async (e) => {
        let pd = $(e.currentTarget).val();
        console.log();
        const response = await fetch(`${base_url('production/getLineByPd')}/${pd}`);
        const data = await response.json();
        
        let option = '<option value="All">All</option>';
        data?.forEach(elem => {
            option += `<option value="${elem.line_cd}">${elem.line_cd}</option>`
        })
        $('#selLineCode').html(option);
    })
})
const getBalance = async () => {
    $(".wrapper").removeClass('d-none');
    var mydate = new Date($('[name=selMonth]').val());
    var linecd = $('[name=selLineCode]').val();
    var pdname = $('[name=selDepartment]').val();
    var selecteddate = $('[name=selMonth]').val();

    var month = mydate.getUTCMonth() + 1;
    // alert(month);
    var year = mydate.getUTCFullYear();
    var dayslength = daysInMonth(month, year);
    alert(year+'-0'+month+'-01');
    const response = await fetch(`${base_url()}production/getBalanceAllNew/${month}/${year}/${dayslength}/${pdname}/${linecd}`);
    // console.log(response)
    
    const data = await response.json();

    if (data.data.length == 0) {
        $('#tblActualBalance').empty();
        $(".wrapper").addClass('d-none');
        return;
    }

    let table = `<thead>
                    <tr>
                        <th class="text-white">LINE CD</th>
                        <th class="text-white">ITEM CD</th>
                        <th></th>`;

    data.header.forEach(element => {
        table += `<th><a href="${element.link}">${element.date}</a></th>`
    });

    table += `<th class="text-white">TOTAL</th></tr>
            </thead>`

    const resultArray = Object.entries(data.data).map(([key, value]) => ({
        id: key,
        data: Object.entries(value).map(([subKey, subValue]) => ({
            item_cd: subKey,
            ...subValue,
        })),
    }));

    let totalPlan = new Array(dayslength).fill(0); 
    let totalActual = new Array(dayslength).fill(0);

    resultArray.forEach(elem => {
        let line_cd = elem.id;
    
        elem.data.forEach(item => {
            let sumPlan = [], sumActual = [], sumDiff = [], sumAccum = [];

            let trPlan = `<tr>
                <td rowspan="4" class="text-center" style="color:#2c2c2c;font-weight: 600;">${line_cd}</td>
                <td rowspan="4" class="fw-bold text-center text-dark">${item['item_cd']}</td>
                <td class="fw-bold text-dark">Plan</td>`;
    
            let trActual = `<tr><td class="fw-bold text-dark">Actual</td>`;
            let trDiff   = `<tr><td class="fw-bold text-dark">Diff</td>`;
            let trAccum  = `<tr><td class="fw-bold text-dark">Accumulate</td>`;
    
            for (let index = 1; index <= dayslength; index++) {
                const element = item[index];
                let currentDate = `${selecteddate}-${index}`;

                sumPlan.push(element.plan);
                sumActual.push(element.actual);
                sumDiff.push(element.diff);
                sumAccum.push(element.accum);

                totalPlan[index - 1] += element.plan; 
                totalActual[index - 1] += element.actual;

                let [planVal, planClassName] = validValue(element.plan, currentDate);
                let [actualVal, actualClassName] = validValue(element.actual, currentDate);
                let [diffVal, diffClassName] = validValue(element.diff, currentDate, true);
                let [accumVal, accumClassName] = validValue(element.accum, currentDate, true);
    
                trPlan   += `<td class="text-center ${planClassName}">${planVal}</td>`;
                trActual += `<td class="text-center ${actualClassName}">${actualVal}</td>`;
                trDiff   += `<td class="text-center ${diffClassName}">${diffVal}</td>`;
                trAccum  += `<td class="text-center ${accumClassName}">${accumVal}</td>`;
            }

            // summary each part number
            let [sumTotalDiff, diffClassName] = validValue(sumActual.reduce(summaryVal, 0) - sumPlan.reduce(summaryVal, 0), '', true);
            trPlan   += `<td>${sumPlan.reduce(summaryVal, 0)}</td></tr>`;
            trActual += `<td>${sumActual.reduce(summaryVal, 0)}</td></tr>`;
            trDiff   += `<td class="${diffClassName} ${sumTotalDiff == 0 ? 'bg-white' : ''}">${sumTotalDiff || 0}</td></tr>`;
            trAccum  += `<td></td></tr>`;
    
            table += trPlan + trActual + trDiff + trAccum;
        });
    });


    //summary all part number

    let trPlan = `<tr>
                    <td rowspan="4" class="text-center" style="color:#2c2c2c;font-weight: 600;">Total</td>
                    <td rowspan="4" class="fw-bold"></td>
                    <td class="fw-bold text-dark">Plan</td>`;
    
    let trActual = `<tr><td class="fw-bold text-dark">Actual</td>`;
    let trDiff   = `<tr><td class="fw-bold text-dark">Diff</td>`;
    let trAccum  = `<tr><td class="fw-bold text-dark">Accumulate</td>`;

    let totalAccum = 0;
    for (let index = 1; index <= dayslength; index++) {
        let currentDate = `${selecteddate}-${index}`;

        let [planVal, planClassName] = validValue(totalPlan[index - 1], currentDate);
        let [actualVal, actualClassName] = validValue(totalActual[index - 1], currentDate);
        let [diffVal, diffClassName] = validValue(totalActual[index - 1] - totalPlan[index - 1], currentDate, true);

        totalAccum += (diffVal || 0);

        let [accumVal, accumClassName] = validValue(totalAccum, currentDate, true);
        
        trPlan   += `<td class="text-center ${planClassName}">${planVal || 0}</td>`;
        trActual += `<td class="text-center ${actualClassName}">${actualVal || 0}</td>`;
        trDiff   += `<td class="text-center ${diffClassName}">${diffVal || 0}</td>`;
        trAccum  += `<td class="text-center ${accumClassName}">${accumVal || 0}</td>`;
    }

    let sumTotalPlan = totalPlan.reduce(summaryVal, 0);
    let sumTotalActual = totalActual.reduce(summaryVal, 0);
    let [sumTotalDiff, diffClassName] = validValue(sumTotalActual - sumTotalPlan, '', true);


    trPlan   += `<td>${sumTotalPlan}</td></tr>`;
    trActual += `<td>${sumTotalActual}</td></tr>`;
    trDiff   += `<td class="${diffClassName}">${sumTotalDiff}</td></tr>`;
    trAccum  += `<td></td></tr>`;

    table += trPlan + trActual + trDiff + trAccum;

    $('#tblActualBalance').html(table)

    $(".wrapper").addClass('d-none');
}
const daysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate();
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
const summaryVal = (accumulator, a) => {
    return accumulator + a;
}
function exportBalance()
    {
        var tab_text="<table border='1px'><tr bgcolor=''>";
        var textRange; var j=0;
        tab = document.getElementById('tblActualBalance'); // id of table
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
   
    
    
