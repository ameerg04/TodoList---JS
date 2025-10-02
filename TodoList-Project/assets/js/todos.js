// Check of specific todos by clicking
$("ul").on("click", "li", function(){
	//we toggle the css class completed in the li to change to the its style after each click 
	$(this).toggleClass("completed");
});

//click on X to delete todo
$("ul").on("click", "span", function(event){
	// we are using a function and because the remove method
	//won't wait for the fadeOut method and it will be removed before it fade
	$(this).parent().fadeOut(500,function(){
		$(this).remove();
	});
	//we use this event method to stop the "publing" property
	//it means that when we click on an 'span' it will activate the
	// click listener of all its parents (the li,ul,body..),we use this
	//method to stop it 
	event.stopPropagation();
});

// adding a new todo
$("input[type='text']").keypress(function(event){
	if(event.which === 13){
		//grabbing new todo from input
		var newTodo=$(this).val();
		//setting back the input to empty string
		$(this).val("");
		//create new li and adding to ul 
		$("ul").append("<li><span><i class='fa fa-trash'></i></span> " + newTodo + "</li>")
	}
});

$(".fa-plus").click(function(){
	$("input[type='text']").fadeToggle();
})