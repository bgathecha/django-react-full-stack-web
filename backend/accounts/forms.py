from django.contrib.auth import get_user_model
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.forms import UserChangeForm


class UserAdminCreationForm(UserCreationForm):
    """
    A custom form for creating new users.
    """

    class Meta:
        model = get_user_model()

        fields = ['email']