from django.shortcuts import render
from django.shortcuts import redirect
from accounts.forms import UserAdminCreationForm


# Create your views here.
def register(request):
    print(f"Register request with values {request}")
    form = UserAdminCreationForm()
    if request.method == 'POST':
        form = UserAdminCreationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('register')
    return render(request, 'registration/register.html', {'form': form})